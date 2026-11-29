// Hand-edited screen (owner decisions, November 2026). Based on the design
// artboard SiapDengar.dc.html. tools/dc2react.py does not overwrite this file.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './SiapDengar.css';

export default class SiapDengar extends DCLogic {
  // Audio has one version: therapist voice with nature sounds (Standar Mashraf).
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="SiapDengar" title="Siapkan audio" style={{ position: "relative", overflow: "hidden", background: "#0F1A2A", color: "#E8EEF5", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0", padding: "8px 24px 32px", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
          <header style={{ display: "flex", alignItems: "center", minHeight: "56px" }}>
            <DcLink href="HariMalam.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#E8EEF5", textDecoration: "none", fontWeight: "700" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
          </header>
          <div role="img" aria-label="Langit malam" style={{ marginTop: "8px", height: "200px", borderRadius: "28px", overflow: "hidden", position: "relative", background: "linear-gradient(180deg,#0B1424 0%,#1A2C47 62%,#3E4A5E 100%)" }}>
            <span style={{ position: "absolute", left: "60px", top: "44px", width: "34px", height: "34px", borderRadius: "50%", boxShadow: "inset 8px -3px 0 0 #F2E6C6" }} />
            <span style={{ position: "absolute", left: "250px", top: "70px", width: "3px", height: "3px", borderRadius: "50%", background: "#F2E6C6", opacity: ".8" }} />
            <span style={{ position: "absolute", left: "300px", top: "40px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".7" }} />
            <span style={{ position: "absolute", left: "-10%", right: "-10%", bottom: "-18px", height: "60px", borderRadius: "50%", background: "#16233A" }} />
          </div>
          <h1 style={{ margin: "22px 0 0", fontSize: "26px", lineHeight: "1.2", fontWeight: "800", letterSpacing: "-.02em" }}>
            {"Ide Mengalir Deras"}
          </h1>
          <p style={{ margin: "4px 0 0", color: "#A3B1C2" }}>
            {"Malam ke-2 dari 7"}
          </p>
          <div style={{ marginTop: "20px", display: "flex", alignItems: "center", gap: "14px", width: "100%", boxSizing: "border-box", padding: "14px 16px", borderRadius: "22px", border: "1px solid #2A3B52", background: "#142236", color: "#E8EEF5" }}>
              <span style={{ flex: "none", width: "56px", height: "56px", borderRadius: "28px", background: "#22344F", color: "#A4D3AB", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                </svg>
              </span>
              <span style={{ flex: "1", minWidth: "0", textAlign: "left" }}>
                <span style={{ display: "block", fontWeight: "800", fontSize: "18px", lineHeight: "1.25", color: "#E8EEF5" }}>
                  {"Suara alam"}
                </span>
                <span style={{ display: "block", marginTop: "2px", fontSize: "14px", color: "#A3B1C2" }}>
                  {"Latar suara alam"}
                </span>
                <svg aria-hidden="true" viewBox="0 0 120 16" width="120" height="16" style={{ display: "block", marginTop: "8px" }}>
                  <g stroke="#A4D3AB" strokeWidth="2" strokeLinecap="round" opacity=".85">
                    <path d="M6 2 V8" />
                    <path d="M18 5 V11" />
                    <path d="M30 1 V7" />
                    <path d="M42 6 V12" />
                  </g>
                  <path d="M56 12 C66 6 76 6 86 12 S106 18 120 10" fill="none" stroke="#7FA7C9" strokeWidth="2" />
                </svg>
              </span>
            </div>
          <div style={{ marginTop: "12px", display: "flex", alignItems: "center", gap: "12px", padding: "10px 14px", borderRadius: "18px", background: "#1A2738" }}>
            <span className="kedip" style={{ flex: "none", width: "36px", height: "36px", borderRadius: "18px", background: "#22344F", color: "#E3C17A", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
              </svg>
            </span>
            <span style={{ color: "#E8EEF5", fontSize: "15px", fontWeight: "700" }}>
              {"Pasang earphone dulu"}
            </span>
          </div>
          <span style={{ flex: "1" }} />
          <DcLink href="Pemutar.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "60px", borderRadius: "30px", background: "#A4D3AB", color: "#0A2418", textDecoration: "none", fontWeight: "800", fontSize: "18px" }}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" style={{ display: "block" }}>
              <path d="M6 4.6v14.8a1 1 0 0 0 1.52.85l12.2-7.4a1 1 0 0 0 0-1.7L7.52 3.75A1 1 0 0 0 6 4.6z" fill="currentColor" />
            </svg>
            {"Putar"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
