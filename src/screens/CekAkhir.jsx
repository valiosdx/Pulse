// Generated from the design artboard CekAkhir.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './CekAkhir.css';

export default class CekAkhir extends DCLogic {
  state = { step: 0, ans: {} };
  renderVals() {
    const Q = [{"q": "Kemarin, Anda merekam video?", "o": ["Ya", "Belum"], "g": 1}, {"q": "Sekarang, Anda lebih seperti apa?", "o": ["Menghindari kamera", "Merekam, lalu dihapus", "Merekam 1 sampai 2 hari seminggu", "Merekam 3 sampai 4 hari seminggu", "Merekam hampir tiap hari"]}, {"q": "Di depan kamera sekarang, rasanya…", "o": ["Takut sekali", "Masih deg-degan", "Biasa saja", "Cukup tenang", "Tenang sekali"]}, {"q": "Yakin bisa terus merekam 5 hari seminggu?", "o": ["Belum yakin", "Agak ragu", "Lumayan yakin", "Yakin sekali"]}, {"q": "Dibanding 7 hari lalu, Anda merasa…", "o": ["Lebih berat", "Sama saja", "Sedikit lebih baik", "Lebih baik", "Jauh lebih baik"]}], T = {"acc": "#0B6E49", "line": "#D5DED6", "card": "#FFFFFF", "selBg": "#E2ECE3", "selFg": "#0B3D2A", "ink": "#13261E"}, s = this.state, n = Q.length, done = s.step >= n;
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
      <Screen name="CekAkhir" title="Cek Akhir" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0", padding: "8px 22px 28px", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
          <header style={{ display: "flex", alignItems: "center", gap: "10px", minHeight: "56px" }}>
            <DcLink href="Tumbuh.dc.html" aria-label="Tutup" style={{ flex: "none", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "44px", height: "48px", marginLeft: "-10px", color: "#13261E" }}>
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
          </header>
          {__v.tanya ? (
            <>
              <div style={{ flex: "1", display: "flex", flexDirection: "column" }}>
                <div style={{ marginTop: "34px", fontSize: "15px", fontWeight: "700", color: "#8A6412" }}>
                  {"Pede di Depan Kamera, hari ke-7"}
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
                    <button onClick={__v.kembali} style={{ alignSelf: "center", minHeight: "48px", padding: "0 16px", border: "0", background: "none", color: "#4E6158", fontWeight: "700" }}>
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
                  <svg role="img" aria-label="Tunas" viewBox="0 0 350 200" width="100%" style={{ display: "block", borderRadius: "28px" }}>
                    <rect width="350" height="200" fill="#F7EFD9" />
                    <circle cx="270" cy="58" r="26" fill="#F6D98A" />
                    <ellipse cx="175" cy="236" rx="250" ry="70" fill="#E6D8AE" />
                    <g transform="translate(175 172) scale(2.4)">
                      <path d="M0 0 V-16" stroke="#2F8A5E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
                      <path d="M0 -12 Q-10 -14 -13 -24 Q-3 -22 0 -12 Z" fill="#44A477" />
                      <path d="M0 -12 Q10 -14 13 -24 Q3 -22 0 -12 Z" fill="#44A477" />
                    </g>
                  </svg>
                </div>
                <h1 style={{ margin: "24px 0 0", fontSize: "32px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-.025em", color: "#13261E" }}>
                  {"Tersimpan."}
                </h1>
                <p style={{ margin: "10px 0 0", color: "#4E6158", fontSize: "17px" }}>
                  {"Hasil 7 malam Anda sudah siap."}
                </p>
                <span style={{ flex: "1" }} />
                <DcLink href="Hasil7Hari.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
                  {"Lihat hasil"}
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
