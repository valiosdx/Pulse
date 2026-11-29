// Generated from the design artboard MateriPromosi.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './MateriPromosi.css';

export default class MateriPromosi extends DCLogic {
  state = { j: 0, ok: false, sv: {} };
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const j = this.state.j;
    const un = i => { const ok = !!this.state.sv[i]; return { t: ok ? 'Tersimpan' : 'Unduh', f: () => this.setState(st => ({ sv: Object.assign({}, st.sv, { [i]: true }) })),
      g: { marginTop: 6, minHeight: 40, padding: '0 14px', borderRadius: 20, border: ok ? 0 : '1.5px solid #0B6E49', background: ok ? '#0B6E49' : 'transparent', color: ok ? '#FFFFFF' : '#0B6E49', fontWeight: 800, fontSize: 14, transition: 'background .25s' } }; };
    return {
      u0: un(0), u1: un(1), u2: un(2), u3: un(3),
      jenis: ['Semua', 'Gambar dan video', 'Kalimat'].map((t, i) => { const on = i === j; return { t, sel: on, pilih: () => this.setState({ j: i }),
        g: { flex: 'none', minHeight: 40, padding: '0 16px', borderRadius: 20, border: on ? 0 : '1px solid #C9D5CB', background: on ? '#13261E' : '#FFFFFF', color: on ? '#FFFFFF' : '#13261E', fontWeight: 700, fontSize: 14 } }; }),
      tampilGambar: j !== 2, tampilKalimat: j !== 1,
      teksSalin: this.state.ok ? 'Tersalin' : 'Salin kalimat',
      salin: () => { this.setState({ ok: true }); clearTimeout(this.t); this.t = setTimeout(() => this.setState({ ok: false }), 2000); }
    };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="MateriPromosi" title="Materi promosi" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="DasborMitra.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Mitra"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 32px" }}>
            <h1 style={{ margin: "0px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Materi promosi"}
            </h1>
            <p style={{ margin: "6px 0 0", color: "#4E6158", fontSize: "16px" }}>
              {"Sudah ditinjau. Tautan Anda sudah terpasang."}
            </p>
            <div role="tablist" aria-label="Jenis materi" style={{ marginTop: "16px", display: "flex", gap: "8px", overflowX: "auto", scrollbarWidth: "none" }}>
              {(__v.jenis || []).map((j, $index) => (
                <React.Fragment key={$index}>
                  <button role="tab" aria-selected={j?.sel} onClick={j?.pilih} style={j?.g}>
                    {j?.t}
                  </button>
                </React.Fragment>
              ))}
            </div>
            {__v.tampilGambar ? (
              <>
                <div style={{ marginTop: "18px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "16px 12px" }}>
                  <div>
                    <span style={{ display: "block", position: "relative", height: "170px", borderRadius: "20px", overflow: "hidden" }}>
                      <span style={{ position: "absolute", inset: "0" }}>
                        <svg aria-hidden="true" viewBox="0 0 350 176" preserveAspectRatio="xMaxYMid slice" style={{ display: "block", width: "100%", height: "100%" }}>
                          <rect width="350" height="176" fill="#8E5068" />
                          <circle cx="262" cy="84" r="44" fill="none" stroke="#F6DDE4" strokeWidth="8" />
                          <rect y="140" width="350" height="36" fill="#6E3B50" />
                          <path d="M262 116 L242 140 M262 116 V140 M262 116 L282 140" stroke="#2A1620" strokeWidth="4" strokeLinecap="round" fill="none" />
                          <rect x="244" y="54" width="36" height="64" rx="7" fill="#2A1620" />
                          <rect x="248" y="60" width="28" height="46" rx="3" fill="#F6DDE4" opacity=".28" />
                          <circle cx="262" cy="111" r="2.5" fill="#F6DDE4" />
                        </svg>
                      </span>
                      <span style={{ position: "absolute", left: "10px", top: "10px", padding: "4px 8px", borderRadius: "10px", background: "rgba(10,36,24,.7)", color: "#FFFFFF", fontSize: "12px", fontWeight: "800" }}>
                        {"Video 15 detik"}
                      </span>
                    </span>
                    <span style={{ display: "block", marginTop: "8px", fontWeight: "700", fontSize: "15px", lineHeight: "1.3" }}>
                      {"Introvert juga bisa FYP"}
                    </span>
                    <button onClick={__v.u0?.f} style={__v.u0?.g}>
                      {__v.u0?.t}
                    </button>
                  </div>
                  <div>
                    <span style={{ display: "block", position: "relative", height: "170px", borderRadius: "20px", overflow: "hidden" }}>
                      <span style={{ position: "absolute", inset: "0" }}>
                        <svg aria-hidden="true" viewBox="0 0 350 176" preserveAspectRatio="xMaxYMid slice" style={{ display: "block", width: "100%", height: "100%" }}>
                          <rect width="350" height="176" fill="#8C6A1E" />
                          <circle cx="262" cy="140" r="46" fill="#F3DFA2" />
                          <rect y="140" width="350" height="36" fill="#6B4F12" />
                          <g transform="translate(211 28) scale(0.85)">
                            <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#0A2418" />
                            <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#0A2418" />
                            <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#0A2418" />
                            <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#0A2418" />
                            <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#0A2418" />
                            <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#0A2418" />
                            <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#0A2418" />
                            <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#0A2418" />
                          </g>
                        </svg>
                      </span>
                    </span>
                    <span style={{ display: "block", marginTop: "8px", fontWeight: "700", fontSize: "15px", lineHeight: "1.3" }}>
                      {"Futuhat Rezeki Premium"}
                    </span>
                    <button onClick={__v.u1?.f} style={__v.u1?.g}>
                      {__v.u1?.t}
                    </button>
                  </div>
                  <div>
                    <span style={{ display: "block", position: "relative", height: "170px", borderRadius: "20px", overflow: "hidden" }}>
                      <svg aria-hidden="true" viewBox="0 0 160 170" width="100%" height="170" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
                        <rect width="160" height="170" fill="#22406E" />
                        <circle cx="24" cy="24" r="1.4" fill="#F2E6C6" opacity=".75" />
                        <circle cx="130" cy="30" r="1.4" fill="#F2E6C6" opacity=".75" />
                        <circle cx="80" cy="128" r="36" fill="#F3C969" />
                        <rect y="128" width="160" height="42" fill="#162C4F" />
                      </svg>
                    </span>
                    <span style={{ display: "block", marginTop: "8px", fontWeight: "700", fontSize: "15px", lineHeight: "1.3" }}>
                      {"Sigap Bangun Subuh, gratis"}
                    </span>
                    <button onClick={__v.u2?.f} style={__v.u2?.g}>
                      {__v.u2?.t}
                    </button>
                  </div>
                  <div>
                    <span style={{ display: "block", position: "relative", height: "170px", borderRadius: "20px", overflow: "hidden" }}>
                      <svg aria-hidden="true" viewBox="0 0 160 170" width="100%" height="170" preserveAspectRatio="xMidYMid slice" style={{ display: "block" }}>
                        <rect width="160" height="170" fill="#0A2A1E" />
                        <circle cx="24" cy="24" r="1.4" fill="#F2E6C6" opacity=".75" />
                        <circle cx="130" cy="40" r="1.4" fill="#F2E6C6" opacity=".75" />
                        <circle cx="80" cy="96" r="40" fill="#F2E9D2" />
                        <rect y="138" width="160" height="32" fill="#0F4A35" />
                        <g transform="translate(44 40) scale(0.6)">
                          <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#6B4F2A" />
                          <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#4FA877" />
                          <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#4FA877" />
                          <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#6FBF8E" />
                          <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#6FBF8E" />
                          <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#8CCB9B" />
                          <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#8CCB9B" />
                          <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#A4D3AB" />
                          <circle cx="53" cy="65" r="2.6" fill="#E3C17A" />
                          <circle cx="50" cy="70" r="2.6" fill="#E3C17A" />
                          <circle cx="55" cy="71" r="2.6" fill="#E3C17A" />
                          <circle cx="67" cy="65" r="2.6" fill="#E3C17A" />
                          <circle cx="70" cy="70" r="2.6" fill="#E3C17A" />
                          <circle cx="65" cy="71" r="2.6" fill="#E3C17A" />
                        </g>
                      </svg>
                      <span style={{ position: "absolute", left: "10px", top: "10px", padding: "4px 8px", borderRadius: "10px", background: "rgba(10,36,24,.7)", color: "#FFFFFF", fontSize: "12px", fontWeight: "800" }}>
                        {"Video 15 detik"}
                      </span>
                    </span>
                    <span style={{ display: "block", marginTop: "8px", fontWeight: "700", fontSize: "15px", lineHeight: "1.3" }}>
                      {"Tumbuh dari dalam"}
                    </span>
                    <button onClick={__v.u3?.f} style={__v.u3?.g}>
                      {__v.u3?.t}
                    </button>
                  </div>
                </div>
              </>
            ) : null}
            {__v.tampilKalimat ? (
              <>
                <div style={{ marginTop: "22px", padding: "18px", borderRadius: "22px", background: "#F7EFD9" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "14px", fontWeight: "800", color: "#7A5A12" }}>
                      {"Kalimat ajakan"}
                    </span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", color: "#0B6E49", fontSize: "13px", fontWeight: "700" }}>
                      <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      {"Sudah ditinjau"}
                    </span>
                  </div>
                  <p style={{ margin: "10px 0 0", fontSize: "17px", lineHeight: "1.5", color: "#3F3418" }}>
                    {"Saya sedang ikut Introvert Content Creator di Mashraf, dan mulai berani tampil. Ini tautannya. Saya dapat komisi bila Anda membeli lewat tautan ini."}
                  </p>
                  <button onClick={__v.salin} style={{ marginTop: "14px", minHeight: "44px", padding: "0 18px", borderRadius: "22px", border: "0", background: "#0B6E49", color: "#FFFFFF", fontWeight: "800", fontSize: "15px" }}>
                    {__v.teksSalin}
                  </button>
                </div>
              </>
            ) : null}
            <p style={{ margin: "26px 0 0", color: "#4E6158", fontSize: "13px", textAlign: "center" }}>
              {"Tanpa janji penghasilan; hasil ikhtiar di tangan Allah."}
            </p>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
