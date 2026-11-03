import 'package:flutter/material.dart';

import '../data/routines.dart';
import '../services/store.dart';
import '../theme/pulse_theme.dart';
import '../widgets/pulse_widgets.dart';

class GoalScreen extends StatefulWidget {
  const GoalScreen({super.key});

  @override
  State<GoalScreen> createState() => _GoalScreenState();
}

class _GoalScreenState extends State<GoalScreen> {
  Goal _goal = Goal.relax;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final saved = StoreScope.of(context).goal;
      if (saved != null) setState(() => _goal = saved);
    });
  }

  Future<void> _continue() async {
    final nav = Navigator.of(context);
    await StoreScope.of(context).completeOnboarding(_goal);
    // The root swaps to Home once onboarding is complete.
    nav.popUntil((r) => r.isFirst);
  }

  @override
  Widget build(BuildContext context) {
    final t = Theme.of(context).textTheme;
    final canPop = Navigator.of(context).canPop();
    return Scaffold(
      body: SafeArea(
        child: Column(
          children: [
            Expanded(
              child: ListView(
                padding: const EdgeInsets.fromLTRB(20, 16, 20, 20),
                children: [
                  if (canPop)
                    Align(
                      alignment: Alignment.centerLeft,
                      child: PulseIconButton(
                        icon: Icons.arrow_back_rounded,
                        label: 'Back',
                        onPressed: () => Navigator.of(context).pop(),
                      ),
                    ),
                  const SizedBox(height: 24),
                  Text('What brings\nyou here?', style: t.headlineMedium),
                  const SizedBox(height: 10),
                  Text(
                    'We’ll put the right routines first. You can change this later.',
                    style: t.bodyLarge?.copyWith(color: PulseColors.textMuted),
                  ),
                  const SizedBox(height: 24),
                  for (final g in Goal.values) ...[
                    PulseOptionCard(
                      title: g.title,
                      description: g.description,
                      chips: g.chips,
                      selected: g == _goal,
                      onTap: () => setState(() => _goal = g),
                    ),
                    const SizedBox(height: 12),
                  ],
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
              child: PulseCta(label: 'Continue', onPressed: _continue),
            ),
          ],
        ),
      ),
    );
  }
}
