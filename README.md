# Mashraf app

Mobile web app for Mashraf, made from the design canvas
"Mashraf UI v2: rancangan fitur dan layar inti".

## Run

```sh
npm install
npm run dev      # development server
npm run build    # production build in dist/
```

The home route `/` is the guest home screen (Beranda tamu). Each design
artboard has one route, for example `/beranda`, `/audio`, `/pemutar`.
See `src/routes.generated.js` for the full list.

## Structure

| Path | Content |
| --- | --- |
| `src/styles/global.css` | Design tokens (colours, fonts) and the base rules that all screens share |
| `src/components/Screen.jsx` | Phone frame of one screen: full viewport height, one phone wide |
| `src/components/DcLink.jsx` | Changes a design link (`Name.dc.html`) into a router link |
| `src/components/Splash.jsx` | Opening animation (moon, palm tree, name). Tap to skip it |
| `src/lib/DCLogic.js` | Base class for screen logic (`state`, `setState`, `renderVals()`) |
| `src/screens/<Name>.jsx` | One screen per design artboard |
| `src/screens/<Name>.css` | Rules for that screen only, scoped to `.s-<Name>` |
| `tools/dc2react.py` | Converter from design artboards to screens |

## Update from the design

1. Download the `project/` folder of the design canvas.
2. Run `python3 tools/dc2react.py <path-to-project>`.

The converter writes `src/screens/*` and `src/routes.generated.js` again.
It does not change `src/components`, `src/lib` or `src/styles`.

A generated screen starts with the line `// Generated from the design artboard`.
A hand-edited screen starts with `// Hand-edited screen`. The converter
does not overwrite a hand-edited screen. To make a screen hand-edited,
change its first line.

## Owner decisions (November 2026)

These changes are in the app, but not on the design canvas:

- Audio has one version only: therapist voice with nature sounds. Binaural beat is removed.
- Login uses a 6-digit code from email, with no password (`KodeMasuk`). The Lupa password screen is removed.
- The Mode tidur screen is removed.
- The Pemutar auto-stop timer is 15, 30 or 45 minutes. The volume goes down over the last 30 seconds. When the audio ends, Pemutar opens Audio Selesai.
- The Tumbuh detail screens (Tahajud, Bebas rokok, Karya, Tonggak) show no numbers and no "Kini Anda" line.
- Hasil 7 Hari shows no sample Skor Tumbuh.
- The bottom menu has Akun. For a guest, Akun opens Masuk.
- An unknown link shows an empty page.

The converter lists the removed and added screens in `REMOVED` and `EXTRA`.

The design boards "Peta fitur" and "Arah desain" are documentation,
not app screens. The converter skips them.
