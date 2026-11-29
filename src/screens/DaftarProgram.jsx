// Hand-edited screen (owner decisions, November 2026). Based on the design
// artboard DaftarProgram.dc.html. tools/dc2react.py does not overwrite this file.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './DaftarProgram.css';

export default class DaftarProgram extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="DaftarProgram" title="Program" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0", overflowY: "auto", paddingBottom: "116px", boxSizing: "border-box", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "12px 20px 32px" }}>
            <header style={{ display: "flex", alignItems: "center", minHeight: "56px" }}>
              <h1 style={{ margin: "0", fontSize: "28px", fontWeight: "800", letterSpacing: "-.02em" }}>
                {"Program"}
              </h1>
            </header>
            <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <DcLink href="ProgramPremium.dc.html" style={{ display: "block", position: "relative", height: "176px", borderRadius: "24px", overflow: "hidden", textDecoration: "none", color: "#FFFFFF" }}>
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
                <span style={{ position: "absolute", left: "18px", right: "150px", bottom: "16px" }}>
                  <span style={{ display: "block", fontSize: "22px", fontWeight: "800", lineHeight: "1.15", letterSpacing: "-.01em" }}>
                    {"Futuhat Rezeki Premium"}
                  </span>
                  <span style={{ display: "block", marginTop: "6px", fontSize: "14px", fontWeight: "600" }}>
                    {"140 hari, 20 audio"}
                  </span>
                </span>
              </DcLink>
              <DcLink href="Program.dc.html" style={{ display: "block", position: "relative", height: "176px", borderRadius: "24px", overflow: "hidden", textDecoration: "none", color: "#FFFFFF" }}>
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
                <span style={{ position: "absolute", left: "18px", right: "150px", bottom: "16px" }}>
                  <span style={{ display: "block", fontSize: "22px", fontWeight: "800", lineHeight: "1.15", letterSpacing: "-.01em" }}>
                    {"Introvert Content Creator"}
                  </span>
                  <span style={{ display: "block", marginTop: "6px", fontSize: "14px", fontWeight: "600" }}>
                    {"49 hari, 7 audio, 12 video"}
                  </span>
                </span>
              </DcLink>
              <DcLink href="DaftarProgram.dc.html" style={{ display: "block", position: "relative", height: "176px", borderRadius: "24px", overflow: "hidden", textDecoration: "none", color: "#FFFFFF" }}>
                <span style={{ position: "absolute", inset: "0" }}>
                  <svg aria-hidden="true" viewBox="0 0 350 176" preserveAspectRatio="xMaxYMid slice" style={{ display: "block", width: "100%", height: "100%" }}>
                    <rect width="350" height="176" fill="#5F5196" />
                    <circle cx="262" cy="78" r="52" fill="#D9D2F0" opacity=".22" />
                    <rect y="140" width="350" height="36" fill="#453A7A" />
                    <path d="M262 87 V138 M244 140 H280" stroke="#1F1840" strokeWidth="4" strokeLinecap="round" fill="none" />
                    <path d="M243 68 a19 19 0 0 0 38 0" stroke="#1F1840" strokeWidth="4" strokeLinecap="round" fill="none" />
                    <rect x="251" y="40" width="22" height="42" rx="11" fill="#1F1840" />
                  </svg>
                </span>
                <span style={{ position: "absolute", left: "18px", right: "150px", bottom: "16px" }}>
                  <span style={{ display: "block", fontSize: "22px", fontWeight: "800", lineHeight: "1.15", letterSpacing: "-.01em" }}>
                    {"Introvert Public Speaker"}
                  </span>
                  <span style={{ display: "block", marginTop: "6px", fontSize: "14px", fontWeight: "600" }}>
                    {"49 hari, 7 audio, 12 video"}
                  </span>
                </span>
              </DcLink>
            </div>
            <h2 style={{ margin: "34px 0 12px", fontSize: "18px", fontWeight: "800" }}>
              {"Segera hadir"}
            </h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              <span style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px dashed #8FA89A", color: "#4E6158", fontWeight: "600", fontSize: "15px" }}>
                {"Neuro Digital Marketing"}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px dashed #8FA89A", color: "#4E6158", fontWeight: "600", fontSize: "15px" }}>
                {"Trainer Handal"}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", minHeight: "40px", padding: "0 14px", borderRadius: "20px", border: "1px dashed #8FA89A", color: "#4E6158", fontWeight: "600", fontSize: "15px" }}>
                {"Sales Superstar"}
              </span>
            </div>
          </div>
          {" "}
        </div>
        <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "120px", zIndex: "19", pointerEvents: "none", background: "linear-gradient(to top,#F2F5F0 30%,transparent)" }} />
        <div style={{ position: "absolute", left: "12px", right: "10px", bottom: "26px", display: "flex", gap: "8px", alignItems: "center", zIndex: "20" }}>
          <nav aria-label="Menu utama" style={{ flex: "1", minWidth: "0", display: "flex", padding: "5px", borderRadius: "999px", background: "rgba(252,252,250,.94)", border: "1px solid rgba(20,24,22,.08)", boxShadow: "0 10px 30px rgba(17,20,19,.10), 0 1px 2px rgba(17,20,19,.06)" }}>
            <DcLink href="BerandaTamu.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#6B706D" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Beranda"}
              </span>
            </DcLink>
            <DcLink href="DaftarProgram.dc.html" aria-current="page" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "rgba(15,134,89,.10)", color: "#0B6E49" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Program"}
              </span>
            </DcLink>
            <DcLink href="Audio.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#6B706D" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Audio"}
              </span>
            </DcLink>
            <DcLink href="Masuk.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#6B706D" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Akun"}
              </span>
            </DcLink>
          </nav>
          <DcLink href="TumbuhTamu.dc.html" className="tumbuh" style={{ position: "relative", flex: "none", alignSelf: "center", width: "74px", height: "74px", borderRadius: "50%", overflow: "hidden", background: "#0A2A1E", color: "#FFFFFF", textDecoration: "none", boxShadow: "0 0 0 1.5px rgba(227,193,122,.6),0 8px 18px rgba(6,20,15,.28)" }}>
            <span aria-hidden="true" style={{ position: "absolute", left: "20px", top: "15px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".8" }} />
            <span aria-hidden="true" style={{ position: "absolute", left: "59px", top: "28px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".8" }} />
            <span aria-hidden="true" style={{ position: "absolute", left: "11px", top: "33px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".8" }} />
            <span aria-hidden="true" style={{ position: "absolute", left: "20px", top: "12px", width: "34px", height: "34px", borderRadius: "50%", background: "#F4ECD6" }} />
            <svg aria-hidden="true" viewBox="0 0 74 43" width="74" height="43" style={{ position: "absolute", left: "0", top: "0", display: "block" }}>
              <g transform="translate(37 43)">
                <g className="goyang">
                  <path d="M0 1 C0 -4 -.6 -8 -1 -12" fill="none" stroke="#2F8A5E" strokeWidth="3.2" strokeLinecap="round" />
                  <path d="M-1 -11 C-3 -17 -9 -21 -15 -20 C-15 -14 -9 -10 -1 -11 Z" fill="#3E9A6B" />
                  <path d="M-.5 -9.5 C1.5 -15 7 -18.5 12 -18 C12 -12.5 7 -8.5 -.5 -9.5 Z" fill="#4FA877" />
                </g>
              </g>
            </svg>
            <span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "43px", bottom: "0", background: "#0B6E49" }} />
            <span style={{ position: "absolute", left: "0", right: "0", top: "45px", textAlign: "center", color: "#FFFFFF", fontSize: "12.5px", fontWeight: "800", lineHeight: "16px", whiteSpace: "nowrap" }}>
              {"Tumbuh"}
            </span>
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
