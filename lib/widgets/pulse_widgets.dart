import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import '../data/routines.dart';
import '../theme/pulse_theme.dart';

/// Four-dot brand mark followed by the "Pulse" wordmark.
class PulseBrandMark extends StatelessWidget {
  const PulseBrandMark({super.key, this.size = 36});
  final double size;

  @override
  Widget build(BuildContext context) {
    final dot = size * 0.26;
    Widget d(Color c) => Container(
      width: dot,
      height: dot,
      decoration: BoxDecoration(color: c, shape: BoxShape.circle),
    );
    return Semantics(
      label: 'Pulse',
      excludeSemantics: true,
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(
            width: size,
            height: size,
            decoration: BoxDecoration(color: const Color(0xFF161616), borderRadius: BorderRadius.circular(10)),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    d(PulseColors.accent),
                    SizedBox(width: size * 0.1),
                    d(PulseColors.orange),
                  ],
                ),
                SizedBox(height: size * 0.1),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    d(PulseColors.purple),
                    SizedBox(width: size * 0.1),
                    d(PulseColors.yellow),
                  ],
                ),
              ],
            ),
          ),
          const SizedBox(width: 10),
          Text(
            'Pulse',
            style: GoogleFonts.interTight(
              fontSize: size * 0.62,
              fontWeight: FontWeight.w800,
              letterSpacing: -0.6,
              color: Colors.white,
            ),
          ),
        ],
      ),
    );
  }
}

/// Crimson callout, rotated −12°, used to overlap a hero object.
class PulseSpeechBubble extends StatelessWidget {
  const PulseSpeechBubble({super.key, required this.text});
  final String text;

  @override
  Widget build(BuildContext context) => Transform.rotate(
    angle: -12 * math.pi / 180,
    child: Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
      decoration: BoxDecoration(color: PulseColors.bubble, borderRadius: BorderRadius.circular(PulseRadii.button)),
      child: Text(
        text,
        style: GoogleFonts.interTight(fontSize: 17, fontWeight: FontWeight.w800, color: Colors.white),
      ),
    ),
  );
}

/// Chip with a lime flame and the current streak.
class PulseStreakPill extends StatelessWidget {
  const PulseStreakPill({super.key, required this.days});
  final int days;

  @override
  Widget build(BuildContext context) {
    final label = days == 1 ? '1 day' : '$days days';
    return Semantics(
      label: 'Streak: $label',
      excludeSemantics: true,
      child: Container(
        height: 44,
        padding: const EdgeInsets.symmetric(horizontal: 14),
        decoration: BoxDecoration(color: PulseColors.chip, borderRadius: BorderRadius.circular(PulseRadii.pill)),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.local_fire_department_rounded, color: PulseColors.accent, size: 20),
            const SizedBox(width: 6),
            Text(
              label,
              style: GoogleFonts.interTight(fontSize: 15, fontWeight: FontWeight.w700, color: Colors.white),
            ),
          ],
        ),
      ),
    );
  }
}

/// Row of equal 56px buttons; the selected one is lime.
class PulseQuickChips<T> extends StatelessWidget {
  const PulseQuickChips({
    super.key,
    required this.values,
    required this.labelOf,
    required this.selected,
    required this.onChanged,
    this.onLight = false,
    this.semanticsOf,
  });
  final List<T> values;
  final String Function(T) labelOf;
  final String Function(T)? semanticsOf;
  final T selected;
  final ValueChanged<T> onChanged;

  /// True when placed on a white panel (uses chipLight instead of chip).
  final bool onLight;

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        for (var i = 0; i < values.length; i++) ...[
          if (i > 0) const SizedBox(width: 8),
          Expanded(child: _chip(values[i])),
        ],
      ],
    );
  }

  Widget _chip(T v) {
    final isSel = v == selected;
    final bg = isSel ? PulseColors.accent : (onLight ? PulseColors.chipLight : PulseColors.chip);
    final fg = isSel || onLight ? PulseColors.ink : Colors.white;
    return Semantics(
      button: true,
      selected: isSel,
      label: semanticsOf?.call(v),
      excludeSemantics: semanticsOf != null,
      child: Material(
        color: bg,
        borderRadius: BorderRadius.circular(PulseRadii.button),
        child: InkWell(
          borderRadius: BorderRadius.circular(PulseRadii.button),
          onTap: () => onChanged(v),
          child: SizedBox(
            height: 56,
            child: Center(
              child: Text(
                labelOf(v),
                maxLines: 1,
                overflow: TextOverflow.fade,
                softWrap: false,
                style: GoogleFonts.interTight(fontSize: 15, fontWeight: FontWeight.w700, color: fg),
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// Clay capsule placeholder (pairs with [PulseClaySphere]).
class PulseClayCapsule extends StatelessWidget {
  const PulseClayCapsule({super.key, required this.tone, this.length = 128, this.angle = -0.6});
  final ClayTone tone;
  final double length;
  final double angle;

  @override
  Widget build(BuildContext context) => ExcludeSemantics(
    child: Transform.rotate(
      angle: angle,
      child: Container(
        width: length,
        height: length * 0.46,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(PulseRadii.pill),
          gradient: RadialGradient(
            center: const Alignment(-0.4, -0.6),
            radius: 1.1,
            colors: [tone.light, tone.mid, tone.dark],
            stops: const [0, 0.4, 1],
          ),
        ),
      ),
    ),
  );
}

/// Placeholder 3D art for a routine (until real renders exist).
Widget routineArt(Routine r, {double size = 112}) => switch (r.shape) {
  ArtShape.sphere => PulseClaySphere(size: size, light: r.tone.light, mid: r.tone.mid, dark: r.tone.dark),
  ArtShape.capsule => PulseClayCapsule(tone: r.tone, length: size * 1.15),
};

/// 44px icon-only button with a required accessibility label.
class PulseIconButton extends StatelessWidget {
  const PulseIconButton({
    super.key,
    required this.icon,
    required this.label,
    required this.onPressed,
    this.background = PulseColors.chip,
    this.foreground = Colors.white,
  });
  final IconData icon;
  final String label;
  final VoidCallback onPressed;
  final Color background;
  final Color foreground;

  @override
  Widget build(BuildContext context) => Semantics(
    button: true,
    label: label,
    excludeSemantics: true,
    child: Tooltip(
      message: label,
      child: Material(
        color: background,
        shape: const CircleBorder(),
        child: InkWell(
          customBorder: const CircleBorder(),
          onTap: onPressed,
          child: SizedBox(width: 44, height: 44, child: Icon(icon, color: foreground, size: 22)),
        ),
      ),
    ),
  );
}
