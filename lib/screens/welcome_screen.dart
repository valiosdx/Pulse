import 'package:flutter/material.dart';

import '../data/routines.dart';
import '../theme/pulse_theme.dart';
import '../widgets/pulse_widgets.dart';
import 'goal_screen.dart';

class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final t = Theme.of(context).textTheme;
    return Scaffold(
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(28, 32, 28, 28),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const PulseBrandMark(),
              Expanded(
                child: LayoutBuilder(
                  builder: (context, c) {
                    final s = (c.biggest.shortestSide * 0.78).clamp(140.0, 260.0);
                    return Center(
                      child: SizedBox(
                        width: s * 1.35,
                        height: s * 1.1,
                        child: Stack(
                          clipBehavior: Clip.none,
                          children: [
                            Positioned(
                              right: 0,
                              bottom: s * 0.02,
                              child: PulseClayCapsule(tone: ClayTone.purple, length: s * 0.62, angle: 0.5),
                            ),
                            Positioned(
                              left: s * 0.12,
                              top: s * 0.08,
                              child: PulseClaySphere(size: s),
                            ),
                            Positioned(left: 0, top: 0, child: const PulseSpeechBubble(text: 'Bye, tension!')),
                          ],
                        ),
                      ),
                    );
                  },
                ),
              ),
              Text('Get\nStarted', style: t.displayLarge),
              const SizedBox(height: 14),
              Text(
                'Turn your phone into a gentle massager for tense shoulders, sore muscles and calmer evenings.',
                style: t.bodyLarge?.copyWith(color: PulseColors.textMuted),
              ),
              const SizedBox(height: 28),
              Row(
                crossAxisAlignment: CrossAxisAlignment.center,
                children: [
                  Expanded(
                    child: Text(
                      'Uses your phone’s vibration motor. Strength depends on your phone.',
                      style: t.bodyMedium?.copyWith(color: PulseColors.textMuted, fontSize: 13, height: 1.4),
                    ),
                  ),
                  const SizedBox(width: 20),
                  Semantics(
                    button: true,
                    label: 'Get started',
                    excludeSemantics: true,
                    child: Material(
                      color: PulseColors.accent,
                      shape: const CircleBorder(),
                      child: InkWell(
                        customBorder: const CircleBorder(),
                        onTap: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => const GoalScreen())),
                        child: const SizedBox(
                          width: 84,
                          height: 84,
                          child: Icon(Icons.arrow_forward_rounded, color: PulseColors.ink, size: 34),
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
