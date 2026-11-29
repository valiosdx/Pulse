// Generated from the design artboard BayarBerhasil.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './BayarBerhasil.css';

export default class BayarBerhasil extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="BayarBerhasil" title="Pembayaran berhasil" style={{ position: "relative", overflow: "hidden", background: "#F7EFD9", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <svg role="img" aria-label="Pohon kurma berbuah saat fajar" viewBox="0 0 390 360" width="390" height="360" style={{ display: "block" }}>
            <rect width="390" height="360" fill="#F7EFD9" />
            <circle cx="195" cy="250" r="96" fill="#F6D98A" />
            <circle cx="195" cy="250" r="130" fill="#F6D98A" opacity=".25" />
            <ellipse cx="195" cy="380" rx="300" ry="90" fill="#E6D8AE" />
            <g transform="translate(117 120) scale(1.3)">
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
            <g transform="translate(70 316) scale(1)">
              <path d="M0 0 V-16" stroke="#2F8A5E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
              <path d="M0 -12 Q-10 -14 -13 -24 Q-3 -22 0 -12 Z" fill="#44A477" />
              <path d="M0 -12 Q10 -14 13 -24 Q3 -22 0 -12 Z" fill="#44A477" />
            </g>
            <g transform="translate(320 312) scale(0.9)">
              <path d="M0 0 V-16" stroke="#2F8A5E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
              <path d="M0 -12 Q-10 -14 -13 -24 Q-3 -22 0 -12 Z" fill="#44A477" />
              <path d="M0 -12 Q10 -14 13 -24 Q3 -22 0 -12 Z" fill="#44A477" />
            </g>
            <ellipse cx="36" cy="318" rx="5" ry="6.5" fill="#8A6A3C" />
          </svg>
          <div style={{ padding: "8px 24px 32px" }}>
            <div style={{ fontSize: "15px", fontWeight: "700", color: "#8A6412" }}>
              {"Alhamdulillah, pembayaran diterima"}
            </div>
            <h1 style={{ margin: "8px 0 0", fontSize: "30px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Introvert Content Creator sudah milik Anda."}
            </h1>
            <div style={{ marginTop: "28px" }}>
              <DcLink href="SebelumMulai.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
                {"Mulai hari pertama"}
              </DcLink>
            </div>
            <DcLink href="IsiProgram.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "48px", marginTop: "6px", fontWeight: "800", fontSize: "15px", textDecoration: "none" }}>
              {"Lihat isi program"}
            </DcLink>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
