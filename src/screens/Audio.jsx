// Hand-edited screen (owner decisions, November 2026). Based on the design
// artboard Audio.dc.html. tools/dc2react.py does not overwrite this file.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Audio.css';

export default class Audio extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Audio" title="Audio" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0", overflowY: "auto", paddingBottom: "116px", boxSizing: "border-box", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "12px 20px 32px" }}>
            <header style={{ display: "flex", alignItems: "center", minHeight: "56px" }}>
              <h1 style={{ margin: "0", fontSize: "28px", fontWeight: "800", letterSpacing: "-.02em" }}>
                {"Audio"}
              </h1>
            </header>
            <label style={{ marginTop: "8px", display: "flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 16px", borderRadius: "26px", background: "#FFFFFF", border: "1px solid #D5DED6", color: "#4E6158" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ display: "block", flex: "none" }}>
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                {"Cari audio"}
              </span>
              <input type="search" placeholder="Cari, misalnya grogi" style={{ flex: "1", minWidth: "0", border: "0", outline: "none", background: "transparent", color: "#13261E", fontSize: "16px" }} />
            </label>
            <div style={{ marginTop: "22px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#4A6FB5", color: "#FFFFFF", textDecoration: "none" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Ibadah"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"Gratis"}
                </span>
              </DcLink>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#7C6BB0", color: "#FFFFFF", textDecoration: "none" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Berani Bicara dan Tampil"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"3 audio"}
                </span>
              </DcLink>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#BF6050", color: "#FFFFFF", textDecoration: "none" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Percaya Diri"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"2 audio"}
                </span>
              </DcLink>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#349092", color: "#FFFFFF", textDecoration: "none" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Tenang di Bawah Tekanan"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"1 audio"}
                </span>
              </DcLink>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#808736", color: "#FFFFFF", textDecoration: "none" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Mengelola Uang"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"1 audio"}
                </span>
              </DcLink>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#8B5D38", color: "#FFFFFF", textDecoration: "none" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Tahan Banting"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"2 audio"}
                </span>
              </DcLink>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#4B8B56", color: "#FFFFFF", textDecoration: "none" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Akhlak Mulia"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"2 audio"}
                </span>
              </DcLink>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#9A5B8D", color: "#FFFFFF", textDecoration: "none" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Fokus dan Produktif"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"1 audio"}
                </span>
              </DcLink>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#B4637A", color: "#FFFFFF", textDecoration: "none" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Kreatif dan Menulis"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"1 audio"}
                </span>
              </DcLink>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#B38B2D", color: "#FFFFFF", textDecoration: "none", opacity: ".62" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Berpikir Besar"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"Segera"}
                </span>
              </DcLink>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#337DA5", color: "#FFFFFF", textDecoration: "none", opacity: ".62" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Belajar Cepat"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"Segera"}
                </span>
              </DcLink>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#C9733D", color: "#FFFFFF", textDecoration: "none", opacity: ".62" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Menjual dan Bernegosiasi"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"Segera"}
                </span>
              </DcLink>
              <DcLink href="Kategori.dc.html" style={{ display: "block", position: "relative", height: "104px", borderRadius: "20px", overflow: "hidden", background: "#5C6A7D", color: "#FFFFFF", textDecoration: "none", opacity: ".62" }}>
                <svg aria-hidden="true" viewBox="0 0 170 104" width="100%" height="104" preserveAspectRatio="xMaxYMax slice" style={{ position: "absolute", inset: "0", display: "block" }}>
                  <circle cx="170" cy="104" r="40" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="9" />
                  <circle cx="170" cy="104" r="70" fill="none" stroke="#FFFFFF" strokeOpacity=".14" strokeWidth="9" />
                </svg>
                <span style={{ position: "absolute", left: "14px", right: "12px", top: "12px", fontWeight: "800", fontSize: "15.5px", lineHeight: "1.2" }}>
                  {"Memimpin"}
                </span>
                <span style={{ position: "absolute", left: "14px", bottom: "10px", fontSize: "13px", fontWeight: "700", opacity: ".9" }}>
                  {"Segera"}
                </span>
              </DcLink>
            </div>
          </div>
          {" "}
        </div>
        <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "120px", zIndex: "19", pointerEvents: "none", background: "linear-gradient(to top,#F2F5F0 30%,transparent)" }} />
        <div style={{ position: "absolute", left: "12px", right: "10px", bottom: "26px", display: "flex", gap: "8px", alignItems: "center", zIndex: "20" }}>
          <nav aria-label="Menu utama" style={{ flex: "1", minWidth: "0", display: "flex", padding: "5px", borderRadius: "999px", background: "rgba(252,252,250,.94)", border: "1px solid rgba(20,24,22,.08)", boxShadow: "0 10px 30px rgba(17,20,19,.10), 0 1px 2px rgba(17,20,19,.06)" }}>
            <DcLink href="Main.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#6B706D" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Beranda"}
              </span>
            </DcLink>
            <DcLink href="DaftarProgram.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#6B706D" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Program"}
              </span>
            </DcLink>
            <DcLink href="Audio.dc.html" aria-current="page" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "rgba(15,134,89,.10)", color: "#0B6E49" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Audio"}
              </span>
            </DcLink>
            <DcLink href="Akun.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#6B706D" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Akun"}
              </span>
            </DcLink>
          </nav>
          <DcLink href="Tumbuh.dc.html" className="tumbuh" style={{ position: "relative", flex: "none", alignSelf: "center", width: "74px", height: "74px", borderRadius: "50%", overflow: "hidden", background: "#0A2A1E", color: "#FFFFFF", textDecoration: "none", boxShadow: "0 0 0 1.5px rgba(227,193,122,.6),0 8px 18px rgba(6,20,15,.28)" }}>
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
