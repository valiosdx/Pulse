// Hand-edited screen (owner decisions, November 2026). Based on the design
// artboard HariMalam.dc.html. tools/dc2react.py does not overwrite this file.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './HariMalam.css';

export default class HariMalam extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="HariMalam" title="Hari ini, malam" style={{ position: "relative", overflow: "hidden", background: "#0F1A2A", color: "#E8EEF5", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "78px", height: "300px", background: "radial-gradient(120% 70% at 50% 100%,rgba(227,193,122,.22),rgba(227,193,122,0) 60%)" }} />
        {" "}
        <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "200px", height: "1px", background: "linear-gradient(90deg,rgba(227,193,122,0),rgba(227,193,122,.45),rgba(227,193,122,0))" }} />
        {" "}
        <div style={{ position: "absolute", inset: "0 0 112px 0", padding: "12px 24px 0", display: "flex", flexDirection: "column" }}>
          {" "}
          <header style={{ display: "flex", alignItems: "center", minHeight: "56px" }}>
            {" "}
            <span style={{ fontSize: "22px", fontWeight: "800", letterSpacing: "-.02em", color: "#A4D3AB" }}>
              {"Mashraf"}
            </span>
            {" "}
            <span style={{ flex: "1" }} />
            {" "}
            <span style={{ color: "#A3B1C2", fontSize: "15px", fontWeight: "600" }}>
              {"21.40"}
            </span>
            {" "}
          </header>
          {" "}
          <div style={{ marginTop: "64px", color: "#A3B1C2", fontSize: "17px", fontWeight: "600" }}>
            {"Malam ke-2 dari 7"}
          </div>
          {" "}
          <h1 style={{ margin: "6px 0 0", fontSize: "36px", lineHeight: "1.12", fontWeight: "800", letterSpacing: "-.025em" }}>
            {"Ide Mengalir Deras"}
          </h1>
          {" "}
          <p style={{ margin: "12px 0 0", color: "#A3B1C2", fontSize: "17px", maxWidth: "300px" }}>
            {"30 menit. Suara terapis dengan latar suara alam."}
          </p>
          {" "}
          <DcLink href="CekDiri.dc.html" style={{ marginTop: "36px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "60px", borderRadius: "30px", background: "#A4D3AB", color: "#0A2418", textDecoration: "none", fontWeight: "800", fontSize: "18px" }}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
              <path d="M6 4.6v14.8a1 1 0 0 0 1.52.85l12.2-7.4a1 1 0 0 0 0-1.7L7.52 3.75A1 1 0 0 0 6 4.6z" fill="currentColor" stroke="none" />
            </svg>
            <span>
              {"Dengarkan"}
            </span>
          </DcLink>
          {" "}
          <p style={{ margin: "12px 0 0", color: "#A3B1C2", fontSize: "15px", textAlign: "center" }}>
            {"Diawali Cek Diri 10 detik. Audio disiapkan sambil Anda menjawab."}
          </p>
          {" "}
          <span style={{ flex: "1" }} />
          {" "}
          <div style={{ borderTop: "1px solid #2A3B52", display: "flex", alignItems: "center", gap: "12px", minHeight: "72px", marginBottom: "8px" }}>
            {" "}
            <span style={{ flex: "1", minWidth: "0" }}>
              <span style={{ display: "block", fontWeight: "700" }}>
                {"Sigap Bangun Subuh"}
              </span>
              <span style={{ display: "block", color: "#A3B1C2", fontSize: "15px" }}>
                {"Juga malam ini, malam ke-5 dari 7"}
              </span>
            </span>
            {" "}
            <DcLink href="CekDiri.dc.html" style={{ minHeight: "48px", padding: "0 18px", borderRadius: "24px", border: "1px solid #2A3B52", display: "flex", alignItems: "center", color: "#E8EEF5", textDecoration: "none", fontWeight: "700" }}>
              {"Dengarkan"}
            </DcLink>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "120px", zIndex: "19", pointerEvents: "none", background: "linear-gradient(to top,#0F1A2A 30%,transparent)" }} />
        <div style={{ position: "absolute", left: "12px", right: "10px", bottom: "26px", display: "flex", gap: "8px", alignItems: "center", zIndex: "20" }}>
          <nav aria-label="Menu utama" style={{ flex: "1", minWidth: "0", display: "flex", padding: "5px", borderRadius: "999px", background: "rgba(18,20,19,.94)", border: "1px solid rgba(255,255,255,.10)", boxShadow: "0 8px 28px rgba(0,0,0,.5)" }}>
            <DcLink href="Main.dc.html" aria-current="page" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "rgba(255,255,255,.08)", color: "#4CC38A" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Beranda"}
              </span>
            </DcLink>
            <DcLink href="DaftarProgram.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#8E918F" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Program"}
              </span>
            </DcLink>
            <DcLink href="Audio.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#8E918F" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Audio"}
              </span>
            </DcLink>
            <DcLink href="Akun.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#8E918F" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Akun"}
              </span>
            </DcLink>
          </nav>
          <DcLink href="Tumbuh.dc.html" className="tumbuh" style={{ position: "relative", flex: "none", alignSelf: "center", width: "74px", height: "74px", borderRadius: "50%", overflow: "hidden", background: "#0A2A1E", color: "#FFFFFF", textDecoration: "none", boxShadow: "0 0 0 1.5px rgba(227,193,122,.6),0 8px 18px rgba(0,0,0,.45)" }}>
            <span aria-hidden="true" style={{ position: "absolute", left: "20px", top: "15px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".8" }} />
            <span aria-hidden="true" style={{ position: "absolute", left: "59px", top: "28px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".8" }} />
            <span aria-hidden="true" style={{ position: "absolute", left: "11px", top: "33px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".8" }} />
            <span aria-hidden="true" style={{ position: "absolute", left: "20px", top: "12px", width: "34px", height: "34px", borderRadius: "50%", background: "#F4ECD6" }} />
            <svg aria-hidden="true" viewBox="0 0 74 43" width="74" height="43" style={{ position: "absolute", left: "0", top: "0", display: "block" }}>
              <g transform="translate(37 43)">
                <g className="goyang">
                  <path d="M0 1 C.6 -7 -.6 -15 0 -22.2" fill="none" stroke="#8A6A3C" strokeWidth="3" strokeLinecap="round" />
                  <g transform="translate(-18 -39.6) scale(.3)" strokeWidth="4" strokeLinejoin="round">
                    <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#2F8A5E" stroke="#2F8A5E" />
                    <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#2F8A5E" stroke="#2F8A5E" />
                    <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#3E9A6B" stroke="#3E9A6B" />
                    <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#3E9A6B" stroke="#3E9A6B" />
                    <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#4FA877" stroke="#4FA877" />
                    <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#4FA877" stroke="#4FA877" />
                    <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#6FBF8E" stroke="#6FBF8E" />
                  </g>
                  <circle cx="-2.4" cy="-19" r="1.5" fill="#E3C17A" />
                  <circle cx="2.4" cy="-19" r="1.5" fill="#E3C17A" />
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
