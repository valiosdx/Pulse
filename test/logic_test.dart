import 'package:flutter_test/flutter_test.dart';
import 'package:pulse/data/patterns.dart';
import 'package:pulse/data/routines.dart';
import 'package:pulse/services/store.dart';

void main() {
  group('MassagePattern.compile', () {
    test('alternates wait/on and keeps the full cycle length', () {
      final c = Patterns.knead.compile(5, amplitudeControl: true);
      expect(c.timings, [0, 120, 90, 120, 90, 450]);
      expect(c.amplitudes, [0, 255, 0, 255, 0, 153]);
      expect(c.cycleMs, 1170); // includes the trailing 300 ms pause
    });

    test('intensity scales amplitude when the phone supports it', () {
      final low = Patterns.steady.compile(1, amplitudeControl: true);
      final high = Patterns.steady.compile(5, amplitudeControl: true);
      expect(low.amplitudes.last, lessThan(high.amplitudes.last));
      expect(low.timings, high.timings);
    });

    test('without amplitude control, intensity changes the duty cycle', () {
      final c = Patterns.pulse.compile(1, amplitudeControl: false);
      expect(c.timings, [0, 100]); // half of the 200 ms burst
      expect(c.cycleMs, 450);
      final full = Patterns.pulse.compile(5, amplitudeControl: false);
      expect(full.timings, [0, 200]);
    });

    test('every pattern compiles to an even, non-empty timing list', () {
      for (final p in Patterns.all) {
        for (var s = 1; s <= 5; s++) {
          for (final amp in [true, false]) {
            final c = p.compile(s, amplitudeControl: amp);
            expect(c.timings, isNotEmpty);
            expect(c.timings.length.isEven, isTrue);
            expect(c.timings.length, c.amplitudes.length);
            expect(c.timings.fold<int>(0, (a, b) => a + b), lessThanOrEqualTo(c.cycleMs));
          }
        }
      }
    });
  });

  group('Streak', () {
    final mon = DateTime(2026, 11, 2, 21);
    test('starts at 1, grows on consecutive days, ignores same-day repeats', () {
      var s = const Streak(0, null).register(mon);
      expect(s.count, 1);
      s = s.register(mon.add(const Duration(hours: 1)));
      expect(s.count, 1);
      s = s.register(DateTime(2026, 11, 3, 7));
      expect(s.count, 2);
    });

    test('resets after a missed day and hides when stale', () {
      final s = Streak(4, DateTime(2026, 11, 2));
      expect(s.visibleOn(DateTime(2026, 11, 3, 23)), 4);
      expect(s.visibleOn(DateTime(2026, 11, 4)), 0);
      expect(s.register(DateTime(2026, 11, 5)).count, 1);
    });
  });

  test('routinesFor puts matching routines first', () {
    final list = routinesFor(Goal.sleep);
    expect(list.first.goals, contains(Goal.sleep));
    expect(list.length, routines.length);
  });
}
