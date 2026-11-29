// Generated from the design artboard Tonggak.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Tonggak.css';

export default class Tonggak extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Tonggak" title="Tonggak 40 hari" style={{ position: "relative", overflow: "hidden", background: "#0A2A1E", color: "#F2EDE0", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <svg aria-hidden="true" viewBox="0 0 390 420" width="390" height="420" style={{ position: "absolute", left: "0", top: "0", display: "block" }}>
          <g className="kedip">
            <circle cx="40" cy="70" r="2" fill="#F2E6C6" opacity=".75" />
            <circle cx="110" cy="130" r="1.4" fill="#F2E6C6" opacity=".75" />
            <circle cx="330" cy="60" r="2" fill="#F2E6C6" opacity=".75" />
            <circle cx="360" cy="180" r="1.4" fill="#F2E6C6" opacity=".75" />
            <circle cx="60" cy="250" r="1.2" fill="#F2E6C6" opacity=".75" />
            <circle cx="320" cy="270" r="1.4" fill="#F2E6C6" opacity=".75" />
            <circle cx="200" cy="50" r="1.6" fill="#F2E6C6" opacity=".75" />
          </g>
          <circle cx="195" cy="230" r="140" fill="#E3C17A" opacity=".10" className="halo" />
          <circle cx="195" cy="230" r="106" fill="#E3C17A" opacity=".16" className="halo" style={{ animationDelay: ".6s" }} />
          <circle cx="195" cy="230" r="80" fill="#F2E9D2" />
          <path d="M0 372 Q195 350 390 372 V420 H0 Z" fill="#0F4A35" />
          <g className="goyang" style={{ transformOrigin: "195px 366px" }}>
            <g transform="translate(87.0 128.4) scale(1.8)">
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
          </g>
        </svg>
        <div style={{ position: "absolute", inset: "0", display: "flex", flexDirection: "column", padding: "8px 24px 34px" }}>
          <header style={{ display: "flex", minHeight: "56px", alignItems: "center" }}>
            <DcLink href="TumbuhRokok.dc.html" aria-label="Tutup" style={{ width: "44px", height: "48px", marginLeft: "-10px", display: "flex", alignItems: "center", justifyContent: "center", color: "#E8EEF5" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ display: "block" }}>
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </DcLink>
          </header>
          <span style={{ flex: "1" }} />
          <div className="naik" style={{ textAlign: "center" }}>
            <div style={{ fontSize: "84px", fontWeight: "800", letterSpacing: "-.05em", lineHeight: ".95", color: "#F2EDE0" }}>
              {"40 hari"}
            </div>
            <div style={{ marginTop: "6px", fontSize: "22px", fontWeight: "700", color: "#CFE0D3" }}>
              {"tanpa rokok."}
            </div>
            <div style={{ marginTop: "18px", display: "inline-flex", alignItems: "center", gap: "10px", padding: "8px 16px", borderRadius: "999px", background: "rgba(255,255,255,.08)", color: "#CFE0D3", fontSize: "14px", fontWeight: "700" }}>
              <span style={{ textDecoration: "line-through", opacity: ".8" }}>
                {"16 batang sehari"}
              </span>
              <span style={{ color: "#E3C17A" }}>
                {"0"}
              </span>
            </div>
            <div style={{ marginTop: "18px", fontSize: "24px", fontWeight: "800", color: "#E3C17A", letterSpacing: "-.02em" }}>
              {"Anda bukan perokok lagi."}
            </div>
          </div>
          <DcLink href="KartuBagikan.dc.html" style={{ marginTop: "28px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "56px", borderRadius: "28px", background: "#E3C17A", color: "#2B1F06", textDecoration: "none", fontWeight: "800", fontSize: "16px" }}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
              <path d="M12 3v12" />
              <path d="m7 8 5-5 5 5" />
              <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
            </svg>
            {"Bagikan kabar baik ini"}
          </DcLink>
          <DcLink href="TumbuhRokok.dc.html" style={{ marginTop: "6px", minHeight: "48px", display: "flex", alignItems: "center", justifyContent: "center", color: "#CFE0D3", textDecoration: "none", fontWeight: "700" }}>
            {"Simpan untuk diri sendiri"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
