// Generated from the design artboard CekMengakar.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './CekMengakar.css';

export default class CekMengakar extends DCLogic {
  state = { step: 0, ans: {} };
  renderVals() {
    const Q = [{"q": "Di depan kamera sekarang, rasanya…", "o": ["Takut sekali", "Masih deg-degan", "Biasa saja", "Cukup tenang", "Tenang sekali"]}, {"q": "Seminggu terakhir, berapa hari Anda merekam?", "o": ["Belum sama sekali", "1 sampai 2 hari", "3 sampai 4 hari", "5 hari atau lebih"], "g": 1}, {"q": "Sekarang, merekam video terasa…", "o": ["Masih harus dipaksa", "Kadang masih berat", "Mulai terbiasa", "Sudah jadi kebiasaan"]}], T = {"acc": "#0B6E49", "line": "#D5DED6", "card": "#FFFFFF", "selBg": "#E2ECE3", "selFg": "#0B3D2A", "ink": "#13261E"}, s = this.state, n = Q.length, done = s.step >= n;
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
      <Screen name="CekMengakar" title="Cek Mengakar" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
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
                  {"Hari ke-66, Pede di Depan Kamera"}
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
                  <svg role="img" aria-label="Pohon kurma dengan akar yang kuat" viewBox="0 0 350 210" width="100%" style={{ display: "block", borderRadius: "28px" }}>
                    <rect width="350" height="210" fill="#F7EFD9" />
                    <circle cx="282" cy="52" r="24" fill="#F6D98A" />
                    <rect y="150" width="350" height="60" fill="#E6D8AE" />
                    <path d="M175 150 Q160 172 130 190 M175 150 V200 M175 150 Q190 172 220 190 M175 156 Q150 166 112 168 M175 156 Q200 166 238 168" stroke="#8A6A3C" strokeWidth="3" strokeLinecap="round" fill="none" />
                    <g transform="translate(125 26) scale(0.94)">
                      <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#7A5A2E" />
                      <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#0B6E49" />
                      <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#0B6E49" />
                      <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#1F7F56" />
                      <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#1F7F56" />
                      <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#2F8A5E" />
                      <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#2F8A5E" />
                      <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#44A477" />
                      <circle cx="53" cy="65" r="2.6" fill="#C99A2E" />
                      <circle cx="50" cy="70" r="2.6" fill="#C99A2E" />
                      <circle cx="55" cy="71" r="2.6" fill="#C99A2E" />
                      <circle cx="67" cy="65" r="2.6" fill="#C99A2E" />
                      <circle cx="70" cy="70" r="2.6" fill="#C99A2E" />
                      <circle cx="65" cy="71" r="2.6" fill="#C99A2E" />
                    </g>
                  </svg>
                </div>
                <h1 style={{ margin: "24px 0 0", fontSize: "32px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-.025em", color: "#0B6E49" }}>
                  {"Mengakar."}
                </h1>
                <p style={{ margin: "10px 0 0", color: "#4E6158", fontSize: "17px" }}>
                  {"Dulu minder di depan kamera. Kini tenang saat kamera menyala. Alhamdulillah."}
                </p>
                <span style={{ flex: "1" }} />
                <figure style={{ margin: "0 0 18px" }}>
                  <blockquote style={{ margin: "0", fontSize: "16px", lineHeight: "1.45", fontWeight: "700" }}>
                    {"“Amal yang paling dicintai Allah adalah yang terus-menerus walaupun sedikit.”"}
                  </blockquote>
                  <figcaption style={{ marginTop: "4px", color: "#4E6158", fontSize: "14px" }}>
                    {"HR. Bukhari dan Muslim"}
                  </figcaption>
                </figure>
                <DcLink href="Tumbuh.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
                  {"Lihat kebun"}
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
