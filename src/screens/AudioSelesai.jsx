// Generated from the design artboard AudioSelesai.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './AudioSelesai.css';

export default class AudioSelesai extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="AudioSelesai" title="Audio selesai" style={{ position: "relative", overflow: "hidden", background: "#0F1A2A", color: "#E8EEF5", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0", padding: "20px 24px 30px", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
          <svg role="img" aria-label="Tunas kecil di bawah bulan sabit" viewBox="0 0 342 230" width="100%" style={{ display: "block", borderRadius: "28px" }}>
            <rect width="342" height="230" fill="#13213A" />
            <circle cx="40" cy="40" r="1.6" fill="#F2E6C6" opacity=".75" />
            <circle cx="90" cy="92" r="1.2" fill="#F2E6C6" opacity=".75" />
            <circle cx="280" cy="40" r="1.6" fill="#F2E6C6" opacity=".75" />
            <circle cx="310" cy="120" r="1.2" fill="#F2E6C6" opacity=".75" />
            <circle cx="200" cy="22" r="1.2" fill="#F2E6C6" opacity=".75" />
            <circle cx="171" cy="96" r="40" fill="#F2E6C6" />
            <circle cx="186" cy="86" r="35" fill="#13213A" />
            <ellipse cx="171" cy="250" rx="240" ry="64" fill="#1F3A35" />
            <g transform="translate(171 196) scale(2.2)">
              <path d="M0 0 V-16" stroke="#44A477" strokeWidth="2.6" strokeLinecap="round" fill="none" />
              <path d="M0 -12 Q-10 -14 -13 -24 Q-3 -22 0 -12 Z" fill="#6FBF8E" />
              <path d="M0 -12 Q10 -14 13 -24 Q3 -22 0 -12 Z" fill="#6FBF8E" />
            </g>
          </svg>
          <h1 style={{ margin: "26px 0 0", fontSize: "30px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em", color: "#F2F5F0" }}>
            {"Malam ke-2 selesai."}
          </h1>
          <p style={{ margin: "8px 0 0", color: "#A3B1C2" }}>
            {"Malam ke-3 besok, insyaAllah."}
          </p>
          <div role="img" aria-label="2 dari 7 malam" style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#A4D3AB" }} />
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#A4D3AB" }} />
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#2A3B52" }} />
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#2A3B52" }} />
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#2A3B52" }} />
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#2A3B52" }} />
            <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#2A3B52" }} />
          </div>
          <span style={{ flex: "1" }} />
          <div style={{ marginTop: "14px" }}>
            <DcLink href="Tumbuh.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#A4D3AB", color: "#0A2418", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
              {"Selesai untuk malam ini"}
            </DcLink>
          </div>
          <DcLink href="Pemutar.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "44px", marginTop: "4px", color: "#A3B1C2", fontWeight: "700", fontSize: "15px", textDecoration: "none" }}>
            {"Ulangi dari awal"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
