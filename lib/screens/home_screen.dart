import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import '../data/routines.dart';
import '../services/store.dart';
import '../theme/pulse_theme.dart';
import '../widgets/pulse_widgets.dart';
import 'goal_screen.dart';
import 'session_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  /// Session length override in minutes; 0 means each routine's own length.
  int _length = 0;

  void _open(Routine r) {
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => SessionScreen(routine: r, minutes: _length == 0 ? r.minutes : _length),
      ),
    );
  }

  String _greeting() {
    final h = DateTime.now().hour;
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  }

  void _showAbout() {
    final store = StoreScope.of(context);
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: PulseColors.surfaceDark,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(PulseRadii.panel))),
      builder: (ctx) {
        final t = Theme.of(ctx).textTheme;
        final body = t.bodyLarge?.copyWith(color: PulseColors.textAccentDark);
        return SafeArea(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24, 28, 24, 20),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('About Pulse', style: t.titleLarge?.copyWith(color: Colors.white)),
                const SizedBox(height: 12),
                Text(
                  'Pulse uses your phone’s vibration motor. How strong it feels depends on your phone, and some '
                  'phones can only switch the motor on or off. On those, Pulse changes intensity by adjusting the rhythm.',
                  style: body,
                ),
                const SizedBox(height: 10),
                Text(
                  'Pulse helps you relax. It isn’t a medical device. If something hurts, stop and check with a '
                  'professional.',
                  style: body,
                ),
                const SizedBox(height: 24),
                PulseCta(
                  label: 'Change my goal',
                  onPressed: () {
                    Navigator.of(ctx).pop();
                    Navigator.of(context).push(MaterialPageRoute(builder: (_) => const GoalScreen()));
                  },
                ),
                const SizedBox(height: 4),
                Center(
                  child: TextButton(
                    onPressed: () {
                      Navigator.of(ctx).pop();
                      store.resetOnboarding();
                    },
                    child: Text(
                      'Show the welcome screen again',
                      style: GoogleFonts.interTight(color: Colors.white, fontWeight: FontWeight.w600),
                    ),
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final store = StoreScope.of(context);
    final t = Theme.of(context).textTheme;
    final list = routinesFor(store.goal);

    return Scaffold(
      body: SafeArea(
        child: CustomScrollView(
          slivers: [
            SliverPadding(
              padding: const EdgeInsets.fromLTRB(20, 16, 20, 0),
              sliver: SliverList.list(
                children: [
                  Row(
                    children: [
                      const PulseBrandMark(size: 32),
                      const Spacer(),
                      PulseStreakPill(days: store.streak.visibleOn(DateTime.now())),
                      const SizedBox(width: 8),
                      PulseIconButton(icon: Icons.more_horiz_rounded, label: 'About Pulse', onPressed: _showAbout),
                    ],
                  ),
                  const SizedBox(height: 36),
                  Text('${_greeting()}.\nWhat needs a rest?', style: t.headlineMedium),
                  const SizedBox(height: 24),
                  Text(
                    'Session length',
                    style: GoogleFonts.interTight(fontSize: 17, fontWeight: FontWeight.w700, color: Colors.white),
                  ),
                  const SizedBox(height: 10),
                  PulseQuickChips<int>(
                    values: const [0, 3, 5, 10, 15],
                    selected: _length,
                    labelOf: (m) => m == 0 ? 'Auto' : '${m}m',
                    semanticsOf: (m) => m == 0 ? 'Routine length' : '$m minutes',
                    onChanged: (m) => setState(() => _length = m),
                  ),
                  const SizedBox(height: 28),
                  Row(
                    children: [
                      Text(
                        'Routines',
                        style: GoogleFonts.interTight(fontSize: 17, fontWeight: FontWeight.w700, color: Colors.white),
                      ),
                      const Spacer(),
                      if (store.goal != null)
                        Text(
                          'For: ${store.goal!.title.toLowerCase()}',
                          style: GoogleFonts.interTight(fontSize: 13, color: PulseColors.textMuted),
                        ),
                    ],
                  ),
                  const SizedBox(height: 12),
                ],
              ),
            ),
            SliverPadding(
              padding: const EdgeInsets.fromLTRB(20, 0, 20, 32),
              sliver: SliverGrid(
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: 2,
                  mainAxisSpacing: 12,
                  crossAxisSpacing: 12,
                  mainAxisExtent: 216,
                ),
                delegate: SliverChildBuilderDelegate(childCount: list.length, (context, i) {
                  final r = list[i];
                  final p = store.progress(r.id);
                  final mins = _length == 0 ? r.minutes : _length;
                  return Semantics(
                    label: '${r.plainTitle}, $mins minutes, ${r.pattern.name} pattern',
                    child: PulseRoutineCard(
                      title: r.title,
                      background: r.background,
                      eyebrow: 'Routine · $mins min',
                      isNew: r.isNew && p == 0,
                      progress: p > 0 && p < 100 ? p : null,
                      art: routineArt(r),
                      onTap: () => _open(r),
                    ),
                  );
                }),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
