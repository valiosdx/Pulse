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
| `src/lib/DCLogic.js` | Base class for screen logic (`state`, `setState`, `renderVals()`) |
| `src/screens/<Name>.jsx` | One screen per design artboard |
| `src/screens/<Name>.css` | Rules for that screen only, scoped to `.s-<Name>` |
| `tools/dc2react.py` | Converter from design artboards to screens |

## Update from the design

1. Download the `project/` folder of the design canvas.
2. Run `python3 tools/dc2react.py <path-to-project>`.

The converter writes `src/screens/*` and `src/routes.generated.js` again.
It does not change `src/components`, `src/lib` or `src/styles`.
If you edit a generated screen by hand, the converter will overwrite
that edit.

The design boards "Peta fitur" and "Arah desain" are documentation,
not app screens. The converter skips them.
