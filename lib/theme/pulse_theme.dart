// Pulse UI style: tokens, theme and core widgets.
// Requires: google_fonts (for Inter Tight).
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

class PulseColors {
  static const canvas = Color(0xFF050505);
  static const surface = Color(0xFFFFFFFF);
  static const surfaceDark = Color(0xFF262626);
  static const chip = Color(0xFF1C1C1C);
  static const chipLight = Color(0xFFF1F1EC);
  static const accent = Color(0xFFC8E11E);
  static const ink = Color(0xFF0B0B0B);
  static const textMuted = Color(0xFFA8A8A8);
  static const textMutedLight = Color(0xFF4A4A4A);
  static const textAccentDark = Color(0xFFD5E68A);
  static const sunny = Color(0xFFFFF6B5);
  static const tagNew = Color(0xFFE8420F);
  static const bubble = Color(0xFFC8183A);
  static const sessionYellow = Color(0xFFF2D400);
  static const sessionGreen = Color(0xFF9CCB1E);
  static const sessionDeep = Color(0xFF1F9A4E);
  static const purple = Color(0xFF9B4DFF);
  static const orange = Color(0xFFFF5A1F);
  static const yellow = Color(0xFFFFD400);
}

class PulseRadii {
  static const optionCard = 28.0;
  static const gridCard = 26.0;
  static const panel = 28.0;
  static const button = 18.0;
  static const pill = 999.0;
}

ThemeData pulseTheme() {
  final base = GoogleFonts.interTightTextTheme();
  return ThemeData(
    useMaterial3: true,
    scaffoldBackgroundColor: PulseColors.canvas,
    colorScheme: const ColorScheme.dark(
      primary: PulseColors.accent,
      onPrimary: PulseColors.ink,
      surface: PulseColors.surfaceDark,
      onSurface: Colors.white,
    ),
    textTheme: base.copyWith(
      displayLarge: base.displayLarge?.copyWith(
        fontSize: 56,
        height: 0.98,
        fontWeight: FontWeight.w700,
        letterSpacing: -2,
        color: Colors.white,
      ),
      headlineMedium: base.headlineMedium?.copyWith(
        fontSize: 33,
        height: 1.05,
        fontWeight: FontWeight.w700,
        letterSpacing: -1,
        color: Colors.white,
      ),
      titleLarge: base.titleLarge?.copyWith(fontSize: 28, fontWeight: FontWeight.w700, letterSpacing: -0.8),
      titleMedium: base.titleMedium?.copyWith(
        fontSize: 22,
        height: 1.05,
        fontWeight: FontWeight.w700,
        letterSpacing: -0.6,
      ),
      bodyLarge: base.bodyLarge?.copyWith(fontSize: 16, height: 1.45),
      labelSmall: base.labelSmall?.copyWith(fontSize: 13, fontWeight: FontWeight.w600),
    ),
  );
}

/// Full-width lime call to action.
class PulseCta extends StatelessWidget {
  const PulseCta({super.key, required this.label, required this.onPressed});
  final String label;
  final VoidCallback onPressed;

  @override
  Widget build(BuildContext context) => SizedBox(
    height: 60,
    width: double.infinity,
    child: FilledButton(
      style: FilledButton.styleFrom(
        backgroundColor: PulseColors.accent,
        foregroundColor: PulseColors.ink,
        shape: const StadiumBorder(),
        textStyle: GoogleFonts.interTight(fontSize: 18, fontWeight: FontWeight.w700),
      ),
      onPressed: onPressed,
      child: Text(label),
    ),
  );
}

/// "NEW" tag.
class PulseNewPill extends StatelessWidget {
  const PulseNewPill({super.key});
  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 4),
    decoration: BoxDecoration(color: PulseColors.tagNew, borderRadius: BorderRadius.circular(PulseRadii.pill)),
    child: Text(
      'NEW',
      style: GoogleFonts.interTight(fontSize: 11, fontWeight: FontWeight.w800, color: Colors.white),
    ),
  );
}

/// Selectable option card (white when selected, charcoal otherwise).
class PulseOptionCard extends StatelessWidget {
  const PulseOptionCard({
    super.key,
    required this.title,
    required this.description,
    required this.selected,
    required this.onTap,
    this.chips = const [],
  });
  final String title;
  final String description;
  final bool selected;
  final VoidCallback onTap;
  final List<String> chips;

  @override
  Widget build(BuildContext context) {
    final fg = selected ? PulseColors.ink : Colors.white;
    return Semantics(
      button: true,
      selected: selected,
      child: Material(
        color: selected ? PulseColors.surface : PulseColors.surfaceDark,
        borderRadius: BorderRadius.circular(PulseRadii.optionCard),
        child: InkWell(
          borderRadius: BorderRadius.circular(PulseRadii.optionCard),
          onTap: onTap,
          child: Container(
            height: 236,
            padding: const EdgeInsets.fromLTRB(24, 26, 24, 24),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        title,
                        style: GoogleFonts.interTight(
                          fontSize: 28,
                          fontWeight: FontWeight.w700,
                          letterSpacing: -0.8,
                          color: fg,
                        ),
                      ),
                    ),
                    selected
                        ? const CircleAvatar(
                            radius: 15,
                            backgroundColor: PulseColors.accent,
                            child: Icon(Icons.check, size: 16, color: PulseColors.ink),
                          )
                        : Container(
                            width: 28,
                            height: 28,
                            decoration: BoxDecoration(
                              shape: BoxShape.circle,
                              border: Border.all(color: PulseColors.accent, width: 2),
                            ),
                          ),
                  ],
                ),
                const SizedBox(height: 12),
                Text(
                  description,
                  style: GoogleFonts.interTight(
                    fontSize: 16,
                    height: 1.45,
                    color: selected ? PulseColors.textMutedLight : PulseColors.textAccentDark,
                  ),
                ),
                const Spacer(),
                Wrap(
                  spacing: 8,
                  children: [
                    for (final c in chips)
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: BoxDecoration(
                          color: selected ? PulseColors.chipLight : const Color(0xFF3A3A3A),
                          borderRadius: BorderRadius.circular(PulseRadii.pill),
                        ),
                        child: Text(
                          c,
                          style: GoogleFonts.interTight(fontSize: 13, fontWeight: FontWeight.w600, color: fg),
                        ),
                      ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// Routine card for the 2-column grid; [art] is a 3D render or placeholder
/// that bleeds off the bottom-right corner.
class PulseRoutineCard extends StatelessWidget {
  const PulseRoutineCard({
    super.key,
    required this.title,
    required this.onTap,
    this.background = PulseColors.surface,
    this.eyebrow = 'Routine',
    this.progress,
    this.isNew = false,
    this.art,
  });
  final String title;
  final VoidCallback onTap;
  final Color background;
  final String eyebrow;
  final int? progress;
  final bool isNew;
  final Widget? art;

  @override
  Widget build(BuildContext context) {
    final dark = background == PulseColors.surfaceDark;
    final fg = dark ? Colors.white : PulseColors.ink;
    return Material(
      color: background,
      clipBehavior: Clip.antiAlias,
      borderRadius: BorderRadius.circular(PulseRadii.gridCard),
      child: InkWell(
        onTap: onTap,
        child: SizedBox(
          height: 216,
          child: Stack(
            children: [
              if (art != null) Positioned(right: -18, bottom: -14, child: art!),
              Padding(
                padding: const EdgeInsets.all(18),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        if (isNew)
                          const PulseNewPill()
                        else
                          Text(
                            eyebrow,
                            style: GoogleFonts.interTight(
                              fontSize: 12,
                              color: dark ? PulseColors.textMuted : const Color(0xFF5A5A5A),
                            ),
                          ),
                        if (progress != null) ...[
                          const SizedBox(width: 8),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                            decoration: BoxDecoration(
                              color: PulseColors.accent,
                              borderRadius: BorderRadius.circular(PulseRadii.pill),
                            ),
                            child: Text(
                              '$progress%',
                              style: GoogleFonts.interTight(
                                fontSize: 12,
                                fontWeight: FontWeight.w700,
                                color: PulseColors.ink,
                              ),
                            ),
                          ),
                        ],
                      ],
                    ),
                    const SizedBox(height: 8),
                    Text(
                      title,
                      style: GoogleFonts.interTight(
                        fontSize: 22,
                        height: 1.05,
                        fontWeight: FontWeight.w700,
                        letterSpacing: -0.6,
                        color: fg,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Clay-style sphere placeholder until real 3D renders exist.
class PulseClaySphere extends StatelessWidget {
  const PulseClaySphere({
    super.key,
    this.size = 112,
    this.light = const Color(0xFFFFE58A),
    this.mid = const Color(0xFFFFC93C),
    this.dark = const Color(0xFFE9A100),
  });
  final double size;
  final Color light, mid, dark;
  @override
  Widget build(BuildContext context) => ExcludeSemantics(
    child: Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        gradient: RadialGradient(
          center: const Alignment(-0.36, -0.44),
          colors: [light, mid, dark],
          stops: const [0, 0.38, 1],
        ),
      ),
    ),
  );
}
