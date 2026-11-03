import 'dart:async';

import 'package:vibration/vibration.dart';

import '../data/patterns.dart';

/// Loops a [MassagePattern] on the phone's vibration motor.
///
/// Each cycle is scheduled with a Dart timer instead of the plugin's
/// `repeat` flag, so looping behaves the same on Android and iOS, and
/// pattern or intensity changes apply on the next cycle.
class MassageEngine {
  Timer? _timer;
  MassagePattern _pattern = Patterns.steady;
  int _intensity = 3;
  bool _running = false;

  bool? _hasVibrator;
  bool? _amplitudeControl;

  bool get running => _running;

  /// Whether this device has a vibration motor at all.
  Future<bool> hasVibrator() async => _hasVibrator ??= await _safe(Vibration.hasVibrator);

  /// Whether the motor strength can be set (most Android phones, iPhone 8+).
  Future<bool> hasAmplitudeControl() async => _amplitudeControl ??= await _safe(Vibration.hasAmplitudeControl);

  Future<void> start(MassagePattern pattern, int intensity) async {
    _pattern = pattern;
    _intensity = intensity;
    _timer?.cancel();
    if (!await hasVibrator()) return;
    await hasAmplitudeControl();
    _running = true;
    _tick();
  }

  void update({MassagePattern? pattern, int? intensity}) {
    if (pattern != null) _pattern = pattern;
    if (intensity != null) _intensity = intensity;
    if (_running) {
      _timer?.cancel();
      _tick();
    }
  }

  Future<void> stop() async {
    _running = false;
    _timer?.cancel();
    _timer = null;
    try {
      await Vibration.cancel();
    } catch (_) {}
  }

  void _tick() {
    if (!_running) return;
    final amp = _amplitudeControl ?? false;
    final c = _pattern.compile(_intensity, amplitudeControl: amp);
    try {
      Vibration.vibrate(pattern: c.timings, intensities: amp ? c.amplitudes : const []);
    } catch (_) {}
    _timer = Timer(Duration(milliseconds: c.cycleMs), _tick);
  }

  static Future<bool> _safe(Future<bool> Function() f) async {
    try {
      return await f();
    } catch (_) {
      return false;
    }
  }
}
