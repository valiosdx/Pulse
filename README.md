# Pulse

A phone massager app: it turns the phone's vibration motor into gentle massage
patterns for relaxation, sore muscles and sleep wind-down. Built with Flutter,
styled with the Pulse UI style (`.claude/skills/pulse-ui-style`).

## Run

```sh
flutter pub get
flutter run            # on a connected Android or iOS phone
flutter test           # pattern compiler + streak logic
```

Vibration only works on a real phone. On web, desktop or a simulator the
session screen says so and the play button is disabled.

## Structure

| Path | What it holds |
|---|---|
| `lib/theme/pulse_theme.dart` | Design tokens, `ThemeData`, core widgets (from the style guide) |
| `lib/widgets/pulse_widgets.dart` | Brand mark, speech bubble, streak pill, quick chips, clay placeholders |
| `lib/data/patterns.dart` | Massage patterns as segments, compiled to vibration timings |
| `lib/data/routines.dart` | Goals and routines (copy, placement tips, defaults) |
| `lib/services/massage_engine.dart` | Loops a pattern on the motor; live intensity and pattern changes |
| `lib/services/store.dart` | Local state: onboarding, goal, streak, per-routine progress |
| `lib/screens/` | Welcome → Goal → Home → Session |

## Notes

- Intensity 1–5 scales motor amplitude where the phone supports it. Phones
  without amplitude control get a shorter on/off rhythm instead.
- `google_fonts` is pinned to 8.x: 9.x targets the standalone `material_ui`
  package, which clashes with the SDK's Material types.
- 3D objects are radial-gradient placeholders until real renders exist.
