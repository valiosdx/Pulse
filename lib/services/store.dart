import 'package:flutter/widgets.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../data/routines.dart';

/// Pure streak logic, kept separate so it can be unit tested.
class Streak {
  const Streak(this.count, this.lastDay);
  final int count;

  /// The last day a session was completed, or null if never.
  final DateTime? lastDay;

  static DateTime dayOf(DateTime t) => DateTime(t.year, t.month, t.day);

  /// Returns the streak after completing a session on [now].
  Streak register(DateTime now) {
    final today = dayOf(now);
    if (lastDay == null) return Streak(1, today);
    final gap = today.difference(dayOf(lastDay!)).inDays;
    if (gap <= 0) return Streak(count, lastDay);
    if (gap == 1) return Streak(count + 1, today);
    return Streak(1, today);
  }

  /// The streak to show on [now]. It stays alive until a full day is missed.
  int visibleOn(DateTime now) {
    if (lastDay == null) return 0;
    final gap = dayOf(now).difference(dayOf(lastDay!)).inDays;
    return gap <= 1 ? count : 0;
  }
}

class PulseStore extends ChangeNotifier {
  PulseStore._(this._prefs);
  final SharedPreferences _prefs;

  static Future<PulseStore> load() async => PulseStore._(await SharedPreferences.getInstance());

  bool get onboarded => _prefs.getBool('onboarded') ?? false;

  Goal? get goal {
    final name = _prefs.getString('goal');
    return Goal.values.where((g) => g.name == name).firstOrNull;
  }

  Streak get streak {
    final last = _prefs.getString('streakLastDay');
    return Streak(_prefs.getInt('streakCount') ?? 0, last == null ? null : DateTime.tryParse(last));
  }

  /// Percentage of the last session completed for [routineId], 0–100.
  int progress(String routineId) => _prefs.getInt('progress_$routineId') ?? 0;

  Future<void> completeOnboarding(Goal goal) async {
    await _prefs.setString('goal', goal.name);
    await _prefs.setBool('onboarded', true);
    notifyListeners();
  }

  Future<void> resetOnboarding() async {
    await _prefs.setBool('onboarded', false);
    notifyListeners();
  }

  Future<void> recordSession(String routineId, {required int percent, required bool completed}) async {
    await _prefs.setInt('progress_$routineId', percent.clamp(0, 100));
    if (completed) {
      final next = streak.register(DateTime.now());
      await _prefs.setInt('streakCount', next.count);
      await _prefs.setString('streakLastDay', next.lastDay!.toIso8601String());
    }
    notifyListeners();
  }
}

/// Makes the [PulseStore] available to the widget tree.
class StoreScope extends InheritedNotifier<PulseStore> {
  const StoreScope({super.key, required PulseStore store, required super.child}) : super(notifier: store);

  static PulseStore of(BuildContext context) => context.dependOnInheritedWidgetOfExactType<StoreScope>()!.notifier!;
}
