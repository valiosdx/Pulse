import 'dart:async';

import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:wakelock_plus/wakelock_plus.dart';

import '../data/patterns.dart';
import '../data/routines.dart';
import '../services/massage_engine.dart';
import '../services/store.dart';
import '../theme/pulse_theme.dart';
import '../widgets/pulse_widgets.dart';

class SessionScreen extends StatefulWidget {
  const SessionScreen({super.key, required this.routine, required this.minutes});
  final Routine routine;
  final int minutes;

  @override
  State<SessionScreen> createState() => _SessionScreenState();
}

class _SessionScreenState extends State<SessionScreen> with WidgetsBindingObserver, SingleTickerProviderStateMixin {
  final _engine = MassageEngine();
  late final AnimationController _sway = AnimationController(vsync: this, duration: const Duration(milliseconds: 3200));
  late PulseStore _store;

  late final int _total = widget.minutes * 60;
  int _elapsed = 0;
  bool _running = false;
  bool _finished = false;
  bool? _canVibrate;
  bool _amplitude = true;
  late int _intensity = widget.routine.intensity;
  late MassagePattern _pattern = widget.routine.pattern;
  Timer? _clock;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _engine.hasVibrator().then((v) async {
      final amp = await _engine.hasAmplitudeControl();
      if (!mounted) return;
      setState(() {
        _canVibrate = v;
        _amplitude = amp;
      });
    });
  }

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _store = StoreScope.of(context);
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    if (state != AppLifecycleState.resumed && _running) _pause();
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    _clock?.cancel();
    _engine.stop();
    _sway.dispose();
    WakelockPlus.disable().catchError((_) {});
    if (!_finished && _elapsed > 0) {
      _store.recordSession(widget.routine.id, percent: _percent, completed: false);
    }
    super.dispose();
  }

  int get _percent => (_elapsed * 100 / _total).floor();

  void _play() {
    setState(() => _running = true);
    _engine.start(_pattern, _intensity);
    _sway.repeat(reverse: true);
    WakelockPlus.enable().catchError((_) {});
    _clock = Timer.periodic(const Duration(seconds: 1), (_) {
      setState(() => _elapsed++);
      if (_elapsed >= _total) _finish();
    });
  }

  void _pause() {
    _clock?.cancel();
    _engine.stop();
    _sway.stop();
    WakelockPlus.disable().catchError((_) {});
    setState(() => _running = false);
  }

  void _finish() {
    _pause();
    setState(() => _finished = true);
    _store.recordSession(widget.routine.id, percent: 100, completed: true);
  }

  String _fmt(int s) => '${(s ~/ 60).toString().padLeft(2, '0')}:${(s % 60).toString().padLeft(2, '0')}';

  @override
  Widget build(BuildContext context) {
    final t = Theme.of(context).textTheme;
    return Scaffold(
      backgroundColor: PulseColors.sessionYellow,
      body: Stack(
        children: [
          Positioned.fill(
            child: AnimatedBuilder(
              animation: _sway,
              builder: (_, _) => CustomPaint(painter: _SessionBlocks(_sway.value)),
            ),
          ),
          SafeArea(
            child: CustomScrollView(
              slivers: [
                SliverFillRemaining(
                  hasScrollBody: false,
                  child: Padding(
                    padding: const EdgeInsets.fromLTRB(20, 16, 20, 20),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        PulseIconButton(
                          icon: Icons.close_rounded,
                          label: 'Close session',
                          background: PulseColors.ink,
                          onPressed: () => Navigator.of(context).pop(),
                        ),
                        const SizedBox(height: 28),
                        Text(widget.routine.title, style: t.headlineMedium?.copyWith(color: PulseColors.ink)),
                        const SizedBox(height: 12),
                        Text(
                          widget.routine.placement,
                          style: t.bodyLarge?.copyWith(color: PulseColors.ink, fontWeight: FontWeight.w500),
                        ),
                        const Spacer(),
                        const SizedBox(height: 24),
                        _finished ? _donePanel(t) : _sessionPanel(t),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _panel(Widget child) => Container(
    width: double.infinity,
    padding: const EdgeInsets.all(22),
    decoration: BoxDecoration(color: PulseColors.surface, borderRadius: BorderRadius.circular(PulseRadii.panel)),
    child: child,
  );

  TextStyle get _section => GoogleFonts.interTight(fontSize: 17, fontWeight: FontWeight.w700, color: PulseColors.ink);

  Widget _sessionPanel(TextTheme t) {
    final remaining = _total - _elapsed;
    return _panel(
      Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Semantics(
                label: '${remaining ~/ 60} minutes ${remaining % 60} seconds left',
                excludeSemantics: true,
                child: Text(
                  _fmt(remaining),
                  style: GoogleFonts.interTight(
                    fontSize: 44,
                    height: 1,
                    fontWeight: FontWeight.w800,
                    letterSpacing: -1,
                    color: PulseColors.ink,
                    fontFeatures: const [FontFeature.tabularFigures()],
                  ),
                ),
              ),
              const Spacer(),
              Text(
                _running ? 'In session' : (_elapsed == 0 ? '${widget.minutes} min' : 'Paused'),
                style: GoogleFonts.interTight(fontSize: 14, color: PulseColors.textMutedLight),
              ),
            ],
          ),
          const SizedBox(height: 14),
          ClipRRect(
            borderRadius: BorderRadius.circular(PulseRadii.pill),
            child: LinearProgressIndicator(
              value: _elapsed / _total,
              minHeight: 8,
              backgroundColor: PulseColors.chipLight,
              valueColor: const AlwaysStoppedAnimation(PulseColors.accent),
            ),
          ),
          const SizedBox(height: 20),
          Text('Intensity', style: _section),
          const SizedBox(height: 10),
          PulseQuickChips<int>(
            values: const [1, 2, 3, 4, 5],
            selected: _intensity,
            onLight: true,
            labelOf: (v) => '$v',
            semanticsOf: (v) => 'Intensity $v of 5',
            onChanged: (v) {
              setState(() => _intensity = v);
              _engine.update(intensity: v);
            },
          ),
          const SizedBox(height: 18),
          Text('Pattern', style: _section),
          const SizedBox(height: 10),
          Wrap(spacing: 8, runSpacing: 8, children: [for (final p in Patterns.all) _patternChip(p)]),
          const SizedBox(height: 8),
          Text(_hint(), style: GoogleFonts.interTight(fontSize: 13, height: 1.4, color: PulseColors.textMutedLight)),
          const SizedBox(height: 18),
          Row(
            children: [
              Semantics(
                button: true,
                label: _running ? 'Pause' : 'Start',
                excludeSemantics: true,
                child: Material(
                  color: _canVibrate == false ? PulseColors.textMuted : PulseColors.ink,
                  shape: const CircleBorder(),
                  child: InkWell(
                    customBorder: const CircleBorder(),
                    onTap: _canVibrate == false && !_running ? null : (_running ? _pause : _play),
                    child: SizedBox(
                      width: 64,
                      height: 64,
                      child: Icon(
                        _running ? Icons.pause_rounded : Icons.play_arrow_rounded,
                        color: PulseColors.accent,
                        size: 34,
                      ),
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: SizedBox(
                  height: 56,
                  child: FilledButton(
                    style: FilledButton.styleFrom(
                      backgroundColor: PulseColors.chipLight,
                      foregroundColor: PulseColors.ink,
                      shape: const StadiumBorder(),
                      textStyle: GoogleFonts.interTight(fontSize: 16, fontWeight: FontWeight.w700),
                    ),
                    onPressed: () => Navigator.of(context).pop(),
                    child: Text(_elapsed == 0 ? 'Not now' : 'End session'),
                  ),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  String _hint() {
    if (_canVibrate == false) return 'This device can’t vibrate. Open Pulse on your phone to start a session.';
    if (!_amplitude) {
      return '${_pattern.description} Your phone can’t vary motor strength, so intensity changes the rhythm.';
    }
    return _pattern.description;
  }

  Widget _patternChip(MassagePattern p) {
    final sel = p.id == _pattern.id;
    return Semantics(
      button: true,
      selected: sel,
      child: Material(
        color: sel ? PulseColors.accent : PulseColors.chipLight,
        borderRadius: BorderRadius.circular(PulseRadii.button),
        child: InkWell(
          borderRadius: BorderRadius.circular(PulseRadii.button),
          onTap: () {
            setState(() => _pattern = p);
            _engine.update(pattern: p);
          },
          child: Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 13),
            child: Text(
              p.name,
              style: GoogleFonts.interTight(fontSize: 15, fontWeight: FontWeight.w700, color: PulseColors.ink),
            ),
          ),
        ),
      ),
    );
  }

  Widget _donePanel(TextTheme t) => _panel(
    Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          children: [
            Expanded(
              child: Text('Nice work.', style: t.titleLarge?.copyWith(color: PulseColors.ink)),
            ),
            const CircleAvatar(
              radius: 18,
              backgroundColor: PulseColors.accent,
              child: Icon(Icons.check_rounded, color: PulseColors.ink),
            ),
          ],
        ),
        const SizedBox(height: 8),
        Text(
          '${widget.minutes} minutes of ${widget.routine.plainTitle.toLowerCase()} done. '
          'Take a slow breath before you get up.',
          style: t.bodyLarge?.copyWith(color: PulseColors.textMutedLight),
        ),
        const SizedBox(height: 20),
        PulseCta(label: 'Done', onPressed: () => Navigator.of(context).pop()),
      ],
    ),
  );
}

/// Hard-edged diagonal colour blocks. [sway] (0–1) nudges the edges while
/// a session runs.
class _SessionBlocks extends CustomPainter {
  _SessionBlocks(this.sway);
  final double sway;

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width, h = size.height;
    final d = (sway - 0.5) * 24;
    canvas.drawRect(Offset.zero & size, Paint()..color = PulseColors.sessionYellow);
    canvas.drawPath(
      Path()
        ..moveTo(0, h * 0.46 + d)
        ..lineTo(w, h * 0.26 - d)
        ..lineTo(w, h)
        ..lineTo(0, h)
        ..close(),
      Paint()..color = PulseColors.sessionGreen,
    );
    canvas.drawPath(
      Path()
        ..moveTo(0, h * 0.78 - d)
        ..lineTo(w, h * 0.56 + d)
        ..lineTo(w, h)
        ..lineTo(0, h)
        ..close(),
      Paint()..color = PulseColors.sessionDeep,
    );
  }

  @override
  bool shouldRepaint(_SessionBlocks old) => old.sway != sway;
}
