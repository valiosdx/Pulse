import 'package:flutter/material.dart';

import '../theme/pulse_theme.dart';
import 'patterns.dart';

enum Goal {
  relax('Relax', 'Unwind after a long day with gentle, even patterns.', ['5–10 min', 'Gentle']),
  recover('Sore muscles', 'Ease tension after training or a day at the desk.', ['Neck', 'Back', 'Legs']),
  sleep('Sleep wind-down', 'Slow, soft patterns to help you relax before bed.', ['Evening', 'Low intensity']);

  const Goal(this.title, this.description, this.chips);
  final String title;
  final String description;
  final List<String> chips;
}

enum ArtShape { sphere, capsule }

/// Placeholder clay palettes until real 3D renders exist.
class ClayTone {
  const ClayTone(this.light, this.mid, this.dark);
  final Color light, mid, dark;

  static const yellow = ClayTone(Color(0xFFFFE58A), Color(0xFFFFC93C), Color(0xFFE9A100));
  static const orange = ClayTone(Color(0xFFFFB48F), Color(0xFFFF7A3D), Color(0xFFD9480F));
  static const purple = ClayTone(Color(0xFFD7B8FF), Color(0xFFA66BFF), Color(0xFF7430D9));
}

class Routine {
  const Routine({
    required this.id,
    required this.title,
    required this.placement,
    required this.pattern,
    required this.minutes,
    required this.intensity,
    required this.goals,
    this.background = PulseColors.surface,
    this.tone = ClayTone.yellow,
    this.shape = ArtShape.sphere,
    this.isNew = false,
  });

  final String id;

  /// Card title. Contains deliberate line breaks.
  final String title;

  /// Where to rest the phone.
  final String placement;
  final MassagePattern pattern;
  final int minutes;

  /// Default intensity step, 1–5.
  final int intensity;
  final Set<Goal> goals;
  final Color background;
  final ClayTone tone;
  final ArtShape shape;
  final bool isNew;

  String get plainTitle => title.replaceAll('\n', ' ');
}

final routines = <Routine>[
  Routine(
    id: 'neck',
    title: 'Neck &\nShoulders',
    placement: 'Rest the phone on your upper trapezius, between your neck and shoulder.',
    pattern: Patterns.knead,
    minutes: 10,
    intensity: 4,
    goals: {Goal.recover, Goal.relax},
    tone: ClayTone.yellow,
  ),
  Routine(
    id: 'sleep',
    title: 'Sleep\nwind-down',
    placement: 'Lie down and rest the phone on your calf or under your palm.',
    pattern: Patterns.drift,
    minutes: 15,
    intensity: 2,
    goals: {Goal.sleep, Goal.relax},
    background: PulseColors.sunny,
    tone: ClayTone.purple,
    shape: ArtShape.capsule,
    isNew: true,
  ),
  Routine(
    id: 'back',
    title: 'Lower\nback',
    placement: 'Sit back with the phone between your lower back and the chair, beside your spine.',
    pattern: Patterns.wave,
    minutes: 8,
    intensity: 4,
    goals: {Goal.recover},
    background: PulseColors.surfaceDark,
    tone: ClayTone.orange,
  ),
  Routine(
    id: 'calves',
    title: 'Calves &\nfeet',
    placement: 'Sit down and rest the phone under your calf, then move it to the arch of your foot.',
    pattern: Patterns.pulse,
    minutes: 6,
    intensity: 3,
    goals: {Goal.recover},
    tone: ClayTone.orange,
    shape: ArtShape.capsule,
  ),
  Routine(
    id: 'reset',
    title: 'Quick\nreset',
    placement: 'Hold the phone against whichever spot feels tight. Breathe slowly.',
    pattern: Patterns.steady,
    minutes: 3,
    intensity: 3,
    goals: {Goal.relax},
    background: PulseColors.surfaceDark,
    tone: ClayTone.yellow,
    shape: ArtShape.capsule,
  ),
  Routine(
    id: 'hands',
    title: 'Hands &\nforearms',
    placement: 'Rest your forearm on the phone, palm up, and let your hand go loose.',
    pattern: Patterns.wave,
    minutes: 5,
    intensity: 3,
    goals: {Goal.relax, Goal.recover},
    tone: ClayTone.yellow,
  ),
];

/// Routines ordered so the ones matching [goal] come first.
List<Routine> routinesFor(Goal? goal) {
  if (goal == null) return routines;
  final match = routines.where((r) => r.goals.contains(goal));
  final rest = routines.where((r) => !r.goals.contains(goal));
  return [...match, ...rest];
}
