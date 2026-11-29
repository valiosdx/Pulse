// Generated from the design artboard CekDiri.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './CekDiri.css';

export default class CekDiri extends DCLogic {
  state = { step: 0, ans: {} };
  renderVals() {
    const Q = [{"q": "Kemarin, Anda memposting konten?", "o": ["Ya", "Belum"], "g": 1}, {"q": "Hari ini, ide konten…", "o": ["Buntu", "Agak sulit", "Lumayan lancar", "Mengalir"]}], T = {"acc": "#A4D3AB", "line": "#2A3B52", "card": "#18273B", "selBg": "rgba(164,211,171,.16)", "selFg": "#E8EEF5", "ink": "#E8EEF5"}, s = this.state, n = Q.length, done = s.step >= n;
    const cur = Q[Math.min(s.step, n - 1)];
    const opts = cur.o.map((t, i) => { const on = s.ans[s.step] === i; return { t, sel: on,
      pilih: () => { const a = Object.assign({}, s.ans); a[s.step] = i; this.setState({ ans: a }); setTimeout(() => this.setState(x => ({ step: x.step + 1 })), 260); },
      g: { display: 'flex', alignItems: 'center', justifyContent: cur.g ? 'center' : 'flex-start', width: '100%', minHeight: cur.g ? 72 : 60, padding: '12px 18px', boxSizing: 'border-box',
        borderRadius: 18, textAlign: cur.g ? 'center' : 'left', border: on ? '2px solid ' + T.acc : '1px solid ' + T.line, background: on ? T.selBg : T.card,
        color: on ? T.selFg : T.ink, fontWeight: 700, fontSize: cur.g ? 18 : 17, lineHeight: 1.3 } }; });
    const seg = Q.map((_, i) => ({ g: { flex: 1, height: 5, borderRadius: 3, background: i <= s.step ? T.acc : T.line } }));
    return { done, tanya: !done, q: cur.q, opts, grid: !!cur.g, list: !cur.g, seg,
      mundur: s.step > 0 && !done, kembali: () => this.setState(x => ({ step: x.step - 1 })) };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="CekDiri" title="Cek Diri" style={{ position: "relative", overflow: "hidden", background: "#0F1A2A", color: "#E8EEF5", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0", padding: "8px 22px 28px", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
          <header style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "56px" }}>
            <DcLink href="HariMalam.dc.html" aria-label="Tutup" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "48px", marginLeft: "-10px", color: "#E8EEF5" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ display: "block" }}>
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </DcLink>
            <div style={{ flex: "1", display: "flex", gap: "6px" }}>
              {(__v.seg || []).map((b, $index) => (
                <React.Fragment key={$index}>
                  <span style={b?.g} />
                </React.Fragment>
              ))}
            </div>
            <DcLink href="SiapDengar.dc.html" style={{ flex: "none", minHeight: "48px", display: "flex", alignItems: "center", paddingLeft: "6px", color: "#A3B1C2", fontWeight: "700", textDecoration: "none" }}>
              {"Lewati"}
            </DcLink>
          </header>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "2px", color: "#A3B1C2", fontSize: "14px", fontWeight: "600" }}>
            <span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#A4D3AB", animation: "napas 4s ease-in-out infinite" }} />
            <span>
              {"Menyiapkan audio…"}
            </span>
          </div>
          {__v.tanya ? (
            <>
              <div style={{ flex: "1", display: "flex", flexDirection: "column" }}>
                <div style={{ marginTop: "34px", fontSize: "15px", fontWeight: "700", color: "#C9B27A" }}>
                  {"Ide Mengalir Deras, malam 2"}
                </div>
                <h1 style={{ margin: "8px 0 0", fontSize: "27px", lineHeight: "1.22", fontWeight: "800", letterSpacing: "-.02em" }}>
                  {__v.q}
                </h1>
                {__v.list ? (
                  <>
                    <div role="radiogroup" style={{ marginTop: "26px", display: "flex", flexDirection: "column", gap: "10px" }}>
                      {(__v.opts || []).map((o, $index) => (
                        <React.Fragment key={$index}>
                          <button role="radio" aria-checked={o?.sel} onClick={o?.pilih} style={o?.g}>
                            {o?.t}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                ) : null}
                {__v.grid ? (
                  <>
                    <div role="radiogroup" style={{ marginTop: "26px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
                      {(__v.opts || []).map((o, $index) => (
                        <React.Fragment key={$index}>
                          <button role="radio" aria-checked={o?.sel} onClick={o?.pilih} style={o?.g}>
                            {o?.t}
                          </button>
                        </React.Fragment>
                      ))}
                    </div>
                  </>
                ) : null}
                <span style={{ flex: "1" }} />
                {__v.mundur ? (
                  <>
                    <button onClick={__v.kembali} style={{ alignSelf: "center", minHeight: "48px", padding: "0 16px", border: "0", background: "none", color: "#A3B1C2", fontWeight: "700" }}>
                      {"Pertanyaan sebelumnya"}
                    </button>
                  </>
                ) : null}
              </div>
            </>
          ) : null}
          {__v.done ? (
            <>
              <div style={{ flex: "1", display: "flex", flexDirection: "column" }}>
                <div style={{ marginTop: "24px" }}>
                  <svg aria-hidden="true" viewBox="0 0 346 180" width="100%" style={{ display: "block", borderRadius: "28px" }}>
                    <rect width="346" height="180" fill="#13213A" />
                    <circle cx="40" cy="40" r="1.6" fill="#F2E6C6" opacity=".75" />
                    <circle cx="90" cy="92" r="1.2" fill="#F2E6C6" opacity=".75" />
                    <circle cx="280" cy="40" r="1.6" fill="#F2E6C6" opacity=".75" />
                    <circle cx="310" cy="120" r="1.2" fill="#F2E6C6" opacity=".75" />
                    <circle cx="200" cy="22" r="1.2" fill="#F2E6C6" opacity=".75" />
                    <circle cx="173" cy="84" r="38" fill="#F2E6C6" />
                    <circle cx="188" cy="74" r="33" fill="#13213A" />
                    <ellipse cx="173" cy="210" rx="240" ry="60" fill="#1F3A35" />
                    <g transform="translate(173 160) scale(2)">
                      <path d="M0 0 V-16" stroke="#44A477" strokeWidth="2.6" strokeLinecap="round" fill="none" />
                      <path d="M0 -12 Q-10 -14 -13 -24 Q-3 -22 0 -12 Z" fill="#6FBF8E" />
                      <path d="M0 -12 Q10 -14 13 -24 Q3 -22 0 -12 Z" fill="#6FBF8E" />
                    </g>
                  </svg>
                </div>
                <h1 style={{ margin: "24px 0 0", fontSize: "32px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-.025em", color: "#F2F5F0" }}>
                  {"Siap."}
                </h1>
                <p style={{ margin: "10px 0 0", color: "#A3B1C2", fontSize: "17px" }}>
                  {"Audio malam ini sudah menunggu."}
                </p>
                <span style={{ flex: "1" }} />
                <DcLink href="SiapDengar.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#A4D3AB", color: "#0A2418", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
                  {"Dengarkan"}
                </DcLink>
              </div>
            </>
          ) : null}
        </div>
        {" "}
      </Screen>
    );
  }
}
