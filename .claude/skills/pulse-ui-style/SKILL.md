---
name: pulse-ui-style
description: Build or review UI for Pulse, the phone massager app, in its house style (black canvas, rounded white/charcoal cards, lime accent, bold Inter Tight type, playful 3D-style objects). Use for any Pulse screen, component, Flutter widget, mockup, store screenshot or landing page.
---

# Pulse UI style

Pulse is a phone massager app (relaxation, sore muscles, sleep wind-down). Its look is playful but premium: a near-black canvas, big rounded cards, one lime accent, heavy tight headlines and colourful clay-like 3D objects that peek out of cards.

Apply these rules to every Pulse screen. When a value isn't covered here, pick the nearest token rather than inventing a new one.

## Colour tokens

| Token | Hex | Use |
|---|---|---|
| canvas | `#050505` | App background on dark screens |
| surface | `#FFFFFF` | Primary / selected cards |
| surfaceDark | `#262626` | Secondary / unselected cards |
| chip | `#1C1C1C` | Chips and secondary buttons on canvas |
| chipLight | `#F1F1EC` | Chips and buttons on white cards |
| accent | `#C8E11E` | Lime: primary CTA, selection check, progress pill, play icon |
| ink | `#0B0B0B` | Text on light surfaces and on lime |
| textMuted | `#A8A8A8` | Secondary text on canvas |
| textMutedLight | `#4A4A4A` | Body text on white cards |
| textAccentDark | `#D5E68A` | Body text on charcoal cards |
| sunny | `#FFF6B5` | Highlight card ("featured", "new") |
| tagNew | `#E8420F` | "NEW" pill (white text) |
| bubble | `#C8183A` | Speech bubble callouts (white text) |
| sessionYellow / Green / Deep | `#F2D400` / `#9CCB1E` / `#1F9A4E` | Session screen colour blocks |
| purple | `#9B4DFF` | Brand mark dot, wave illustration |

The brand mark is four dots in a 2×2 grid (lime, orange `#FF5A1F`, purple, yellow `#FFD400`) on a `#161616` rounded square, followed by the "Pulse" wordmark at weight 800.

Colour rules:
- One accent only (lime). Never put lime text on white; lime is a fill, with ink on top.
- Session screens are the only place with full-bleed colour. They use hard-edged diagonal blocks, never gradient washes.
- Body text must hit 4.5:1 contrast. Use the muted tokens above, not lighter greys.

## Typography

- Family: **Inter Tight** (Google Fonts). Fallback: system sans.
- Scale: hero 56/0.98 w700 tracking −2 · screen title 32–34/1.05 w700 tracking −1 · card title 28 w700 tracking −0.8 · grid card title 22/1.05 w700 tracking −0.6 · section 17 w700 · body 16/1.45 w400 · caption 13–15 · timer 44 w800 tabular numbers.
- Headlines break on purpose ("Get↵Started", "Neck &↵Shoulders").

## Shape and spacing

- Screen padding: 20px sides (28 on hero screens), 60–72px top.
- Radii: option cards 28, grid cards 26, panels 28, buttons/chips 18, pills 999, brand mark 10.
- Grid: two columns, 12px gap, cards 216px tall.
- Primary CTA: a full-width lime pill 60px tall, or an 84px lime circle with an icon on hero screens.
- Touch targets ≥44px. Icon-only buttons need an accessibility label.

## Components

1. **Option card:** a white card (selected, lime check circle top right) or a charcoal card (unselected, 2px lime ring). Title 28, two-line description, chips pinned to the bottom.
2. **Routine card:** a white, sunny or charcoal card in the 2-column grid. It has an eyebrow ("Routine" 12px muted) plus an optional lime progress pill ("68%") or NEW pill, and a two-line title. A 3D object bleeds off the bottom-right corner (card clips it).
3. **Card action:** a 32px circle top right, either charcoal with a white kebab or lime with an ink download arrow.
4. **Quick chips:** a row of equal 56px buttons; the selected one is lime.
5. **Session panel:** a white rounded panel holding the timer, a 5-step intensity segmented control (selected step lime) and controls. The pause/play control is a 64px ink circle with a lime icon; the secondary action is a light pill.
6. **Speech bubble:** a crimson rounded rectangle rotated −12°, with white bold text, overlapping the hero object.
7. **Streak pill:** a chip with a lime flame icon and "5 days".

## 3D objects

Use soft, glossy, clay-like objects with a top-left highlight and inner shadow on the lower right (spheres, pills, capsules). Pair them with the card colour: yellow and orange on white, purple on sunny, blurred grey for locked or downloading items. In code, use real renders where available. Otherwise use radial-gradient placeholders and mark them as placeholders. Never use other brands' characters or mascots.

## Copy rules (store-safe massager framing)

- Talk about relaxation, tension, sore muscles, recovery and sleep. Example: "Rest the phone on your upper trapezius."
- No sexual words, innuendo or double meanings, anywhere: UI, store listing, screenshots or ads.
- No medical claims ("treats", "cures", "heals"). Use "helps you relax" instead.
- Be honest about phone limits (vibration strength depends on the phone).
- Short, warm, second person. Sentence case, except the NEW tag.

## Flutter

For the Flutter app, start from `references/pulse_theme.dart`. It has the tokens as constants, a `ThemeData`, and the option card, routine card, NEW pill and lime CTA widgets. Keep new widgets on those tokens.

## Checklist before shipping a screen

- [ ] Canvas `#050505` (or session colour blocks), one lime accent only
- [ ] Inter Tight, headline tracking negative, scale from the table
- [ ] Radii and padding from the tokens
- [ ] Contrast ≥4.5:1 for body text; labels on icon-only buttons
- [ ] Copy passes the store-safe rules
