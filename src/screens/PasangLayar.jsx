// Generated from the design artboard PasangLayar.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './PasangLayar.css';

export default class PasangLayar extends DCLogic {
  state = { t: 'a' };
  renderVals() {
    const a = this.state.t === 'a';
    const g = on => ({ minHeight: 44, borderRadius: 22, border: 0, background: on ? '#FFFFFF' : 'transparent', color: on ? '#0B5A3C' : '#4E6158', fontWeight: 800, fontSize: 15, boxShadow: on ? '0 1px 3px rgba(19,38,30,.15)' : 'none' });
    const A = ['Buka mashraf.id di Chrome.', 'Ketuk tiga titik di kanan atas.', 'Pilih Tambahkan ke layar utama.'];
    const I = ['Buka mashraf.id di Safari.', 'Ketuk tombol Bagikan di bawah layar.', 'Pilih Tambah ke Layar Utama.'];
    return { isA: a, isI: !a, gA: g(a), gI: g(!a), pilihA: () => this.setState({ t: 'a' }), pilihI: () => this.setState({ t: 'i' }),
      langkah: (a ? A : I).map((t, i) => ({ n: String(i + 1), t })) };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="PasangLayar" title="Pasang di layar HP" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="Akun.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Akun"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 36px" }}>
            <svg role="img" aria-label="Ikon Mashraf di layar utama HP" viewBox="0 0 230 300" width="230" height="300" style={{ display: "block", margin: "0 auto" }}>
              <rect x="6" y="6" width="218" height="288" rx="30" fill="#13261E" />
              <rect x="14" y="14" width="202" height="272" rx="24" fill="#4A7A68" />
              <rect x="90" y="22" width="50" height="8" rx="4" fill="#13261E" />
              <rect x="22" y="44" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="68" y="44" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="114" y="44" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="160" y="44" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="22" y="98" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="68" y="98" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <g transform="translate(114 98)">
                <rect width="34" height="34" rx="9" fill="#0A2A1E" />
                <circle cx="17" cy="15" r="8" fill="#F2E9D2" />
                <g transform="translate(9.2 4.6) scale(.13)">
                  <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#6B4F2A" />
                  <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#4FA877" />
                  <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#4FA877" />
                  <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#6FBF8E" />
                  <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#6FBF8E" />
                  <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#8CCB9B" />
                  <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#8CCB9B" />
                  <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#A4D3AB" />
                </g>
                <rect y="27" width="34" height="7" fill="#0F4A35" />
              </g>
              <text x="131" y="143" textAnchor="middle" fontFamily="Plus Jakarta Sans,system-ui,sans-serif" fontSize="8.5" fontWeight="800" fill="#FFFFFF">
                {"Mashraf"}
              </text>
              <circle cx="131" cy="115" r="24" fill="none" stroke="#E3C17A" strokeWidth="2.5" />
              <rect x="160" y="98" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="22" y="152" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="68" y="152" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="114" y="152" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="160" y="152" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="22" y="206" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="68" y="206" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="114" y="206" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
              <rect x="160" y="206" width="34" height="34" rx="9" fill="#FFFFFF" fillOpacity=".22" />
            </svg>
            <h1 style={{ margin: "18px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Pasang di layar HP"}
            </h1>
            <p style={{ margin: "6px 0 0", color: "#4E6158", fontSize: "16px" }}>
              {"Buka Mashraf langsung dari layar HP."}
            </p>
            <div role="tablist" aria-label="Jenis HP" style={{ marginTop: "20px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "6px", padding: "5px", borderRadius: "26px", background: "#E2ECE3" }}>
              <button role="tab" aria-selected={__v.isA} onClick={__v.pilihA} style={__v.gA}>
                {"Android"}
              </button>
              <button role="tab" aria-selected={__v.isI} onClick={__v.pilihI} style={__v.gI}>
                {"iPhone"}
              </button>
            </div>
            <ol style={{ listStyle: "none", margin: "18px 0 0", padding: "0" }}>
              {(__v.langkah || []).map((s, $index) => (
                <React.Fragment key={$index}>
                  <li style={{ display: "grid", gridTemplateColumns: "34px minmax(0, 1fr)", gap: "12px", padding: "12px 0", borderBottom: "1px solid #D5DED6" }}>
                    <span style={{ width: "30px", height: "30px", borderRadius: "15px", background: "#0B6E49", color: "#FFFFFF", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {s?.n}
                    </span>
                    <span style={{ paddingTop: "4px" }}>
                      {s?.t}
                    </span>
                  </li>
                </React.Fragment>
              ))}
            </ol>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
