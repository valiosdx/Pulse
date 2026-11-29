// Hand-edited screen (owner decisions, November 2026). Based on the design
// artboard TumbuhTamu.dc.html. tools/dc2react.py does not overwrite this file.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './TumbuhTamu.css';

export default class TumbuhTamu extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="TumbuhTamu" title="Tumbuh, belum login" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0", overflowY: "auto", paddingBottom: "116px", boxSizing: "border-box", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "12px 20px 32px" }}>
            <header style={{ display: "flex", alignItems: "center", minHeight: "56px" }}>
              <h1 style={{ margin: "0", fontSize: "28px", fontWeight: "800", letterSpacing: "-.02em" }}>
                {"Tumbuh"}
              </h1>
            </header>
            <figure style={{ margin: "8px 0 0", borderRadius: "28px", overflow: "hidden" }}>
              <svg role="img" aria-label="Kebun kurma: pohon, tunas, dan benih" viewBox="0 0 350 190" width="100%" style={{ display: "block" }}>
                <rect width="350" height="190" fill="#E6F0E2" />
                <circle cx="278" cy="64" r="30" fill="#F6E7B8" />
                <ellipse cx="110" cy="172" rx="220" ry="60" fill="#D2E5CF" />
                <ellipse cx="300" cy="178" rx="170" ry="50" fill="#C4DCC3" />
                <rect y="150" width="350" height="40" fill="#A9CDAC" />
                <ellipse cx="26" cy="146" rx="5" ry="6.5" fill="#8A6A3C" />
                <ellipse cx="52" cy="146" rx="5" ry="6.5" fill="#8A6A3C" />
                <ellipse cx="78" cy="146" rx="5" ry="6.5" fill="#8A6A3C" />
                <ellipse cx="104" cy="146" rx="5" ry="6.5" fill="#8A6A3C" />
                <g transform="translate(144 150) scale(1)">
                  <path d="M0 0 V-16" stroke="#2F8A5E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
                  <path d="M0 -12 Q-10 -14 -13 -24 Q-3 -22 0 -12 Z" fill="#44A477" />
                  <path d="M0 -12 Q10 -14 13 -24 Q3 -22 0 -12 Z" fill="#44A477" />
                </g>
                <g transform="translate(176 150) scale(1)">
                  <path d="M0 0 V-16" stroke="#2F8A5E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
                  <path d="M0 -12 Q-10 -14 -13 -24 Q-3 -22 0 -12 Z" fill="#44A477" />
                  <path d="M0 -12 Q10 -14 13 -24 Q3 -22 0 -12 Z" fill="#44A477" />
                </g>
                <g opacity=".28">
                  <g transform="translate(194 84) scale(0.5)">
                    <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#7A5A2E" />
                    <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#1F7F56" />
                    <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#1F7F56" />
                    <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#2F8A5E" />
                    <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#2F8A5E" />
                    <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#44A477" />
                  </g>
                  <g transform="translate(232.8 68.2) scale(0.62)">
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
                  <g transform="translate(286 84) scale(0.5)">
                    <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#7A5A2E" />
                    <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#1F7F56" />
                    <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#1F7F56" />
                    <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#2F8A5E" />
                    <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#2F8A5E" />
                    <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#44A477" />
                  </g>
                </g>
              </svg>
            </figure>
            <h1 style={{ margin: "26px 0 0", fontSize: "26px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Tanam benih pertama Anda."}
            </h1>
            <p style={{ margin: "8px 0 0", color: "#4E6158", fontSize: "16px" }}>
              {"Setiap audio tumbuh jadi satu pohon kurma."}
            </p>
            <div style={{ marginTop: "22px" }}>
              <DcLink href="Daftar.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
                {"Daftar gratis"}
              </DcLink>
            </div>
            <p style={{ margin: "14px 0 0", textAlign: "center", color: "#4E6158" }}>
              {"Sudah punya akun? "}
              <DcLink href="Masuk.dc.html" style={{ fontWeight: "800", textDecoration: "none" }}>
                {"Masuk"}
              </DcLink>
            </p>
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
          <DcLink href="TumbuhTamu.dc.html" aria-current="page" className="tumbuh buka" style={{ position: "relative", flex: "none", alignSelf: "center", width: "74px", height: "74px", borderRadius: "50%", overflow: "hidden", background: "#0A2A1E", color: "#FFFFFF", textDecoration: "none", boxShadow: "0 0 0 3px #E3C17A,0 0 18px 5px rgba(240,200,110,.55)" }}>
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
