/// Vibration patterns, described as segments and compiled to the
/// `[wait, on, wait, on, ...]` format the vibration plugin expects.
class Segment {
  const Segment(this.ms, this.level);

  /// Length of this segment in milliseconds.
  final int ms;

  /// 0 = motor off, 1 = full strength at the chosen intensity.
  final double level;
}

class CompiledPattern {
  const CompiledPattern(this.timings, this.amplitudes, this.cycleMs);

  /// Alternating wait/on durations, starting with a wait.
  final List<int> timings;

  /// Amplitude (0–255) for each entry in [timings]; waits are 0.
  final List<int> amplitudes;

  /// Full cycle length, including any trailing pause.
  final int cycleMs;
}

class MassagePattern {
  const MassagePattern({required this.id, required this.name, required this.description, required this.segments});

  final String id;
  final String name;
  final String description;
  final List<Segment> segments;

  /// Compiles the pattern for an intensity step from 1 to 5.
  ///
  /// With amplitude control, intensity scales the motor strength. Without it,
  /// the motor is either on or off, so intensity changes the duty cycle
  /// instead: lower steps run shorter bursts with longer gaps.
  CompiledPattern compile(int step, {required bool amplitudeControl}) {
    final s = step.clamp(1, 5);
    final scale = 0.4 + 0.15 * (s - 1); // 0.40 … 1.00
    final duty = 0.5 + 0.125 * (s - 1); // 0.50 … 1.00

    final timings = <int>[];
    final amps = <int>[];
    var wait = 0;
    var total = 0;
    for (final seg in segments) {
      total += seg.ms;
      if (seg.level <= 0) {
        wait += seg.ms;
        continue;
      }
      final on = amplitudeControl ? seg.ms : (seg.ms * duty).round().clamp(1, seg.ms);
      timings
        ..add(wait)
        ..add(on);
      amps
        ..add(0)
        ..add((seg.level * scale * 255).round().clamp(1, 255));
      wait = seg.ms - on;
    }
    return CompiledPattern(timings, amps, total);
  }
}

List<Segment> _ramp(List<double> levels, int ms) => [for (final l in levels) Segment(ms, l)];

class Patterns {
  static const steady = MassagePattern(
    id: 'steady',
    name: 'Steady',
    description: 'An even, constant hum.',
    segments: [Segment(1500, 1.0)],
  );

  static final wave = MassagePattern(
    id: 'wave',
    name: 'Wave',
    description: 'Rises and falls like a slow breath.',
    segments: [
      ..._ramp(const [0.35, 0.5, 0.65, 0.8, 1.0, 0.8, 0.65, 0.5, 0.35], 220),
      const Segment(300, 0),
    ],
  );

  static const pulse = MassagePattern(
    id: 'pulse',
    name: 'Pulse',
    description: 'Quick, rhythmic taps.',
    segments: [Segment(200, 1.0), Segment(250, 0)],
  );

  static const knead = MassagePattern(
    id: 'knead',
    name: 'Knead',
    description: 'Two short presses, then a long roll.',
    segments: [
      Segment(120, 1.0),
      Segment(90, 0),
      Segment(120, 1.0),
      Segment(90, 0),
      Segment(450, 0.6),
      Segment(300, 0),
    ],
  );

  static final drift = MassagePattern(
    id: 'drift',
    name: 'Drift',
    description: 'Soft, slow swells for winding down.',
    segments: [
      ..._ramp(const [0.25, 0.35, 0.45, 0.55, 0.45, 0.35, 0.25], 320),
      const Segment(900, 0),
    ],
  );

  static final all = <MassagePattern>[steady, wave, pulse, knead, drift];

  static MassagePattern byId(String id) => all.firstWhere((p) => p.id == id, orElse: () => steady);
}
