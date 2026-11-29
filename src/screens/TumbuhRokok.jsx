// Generated from the design artboard TumbuhRokok.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './TumbuhRokok.css';

export default class TumbuhRokok extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="TumbuhRokok" title="Bebas rokok" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "8px 20px 40px" }}>
            <header style={{ display: "flex", alignItems: "center", minHeight: "56px" }}>
              <DcLink href="Tumbuh.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "4px", minHeight: "48px", marginLeft: "-6px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="m15 18-6-6 6-6" />
                </svg>
                {"Tumbuh"}
              </DcLink>
              <span style={{ flex: "1" }} />
              <DcLink href="KartuBagikan.dc.html" aria-label="Bagikan" style={{ width: "44px", height: "44px", borderRadius: "22px", display: "flex", alignItems: "center", justifyContent: "center", background: "#E2ECE3", color: "#0B6E49" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                  <path d="M12 3v12" />
                  <path d="m7 8 5-5 5 5" />
                  <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
                </svg>
              </DcLink>
            </header>
            <section style={{ position: "relative", marginTop: "4px", height: "300px", borderRadius: "30px", overflow: "hidden", background: "#DDEFE2", color: "#0B3D2A" }}>
              <svg aria-hidden="true" viewBox="0 0 350 300" width="100%" height="300" style={{ position: "absolute", inset: "0", display: "block" }}>
                <circle cx="280" cy="70" r="58" fill="#FFFFFF" opacity=".55" className="halo" />
                <circle cx="280" cy="70" r="34" fill="#F6E7B8" />
                <ellipse cx="290" cy="300" rx="140" ry="64" fill="#BFDDC6" />
                <g transform="translate(246.0 133.2) scale(0.9)">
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
              </svg>
              <div style={{ position: "absolute", left: "22px", right: "22px", bottom: "22px" }}>
                <div style={{ color: "#2F6B4C", fontSize: "14px", fontWeight: "800" }}>
                  {"Bebas rokok"}
                </div>
                <div style={{ marginTop: "6px" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "8px", color: "#0B3D2A" }}>
                    <span style={{ fontSize: "76px", fontWeight: "800", letterSpacing: "-.04em", lineHeight: "1" }}>
                      {"40"}
                    </span>
                    <span style={{ fontSize: "17px", fontWeight: "700", opacity: ".85" }}>
                      {"hari"}
                    </span>
                  </div>
                </div>
                <div style={{ marginTop: "14px", fontSize: "22px", fontWeight: "800", letterSpacing: "-.02em" }}>
                  {"Kini Anda bukan perokok."}
                </div>
              </div>
            </section>
            <DcLink href="Tonggak.dc.html" style={{ marginTop: "14px", display: "flex", alignItems: "center", gap: "14px", padding: "14px 16px", borderRadius: "24px", background: "#0A2A1E", color: "#F2EDE0", textDecoration: "none" }}>
              <span style={{ flex: "none", width: "46px", height: "46px", borderRadius: "50%", background: "#E3C17A", color: "#3F2D07", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "800", fontSize: "17px" }}>
                {"40"}
              </span>
              <span style={{ flex: "1", fontWeight: "800" }}>
                {"Tonggak baru tercapai"}
              </span>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none", color: "#E3C17A" }}>
                <path d="m9 18 6-6-6-6" />
              </svg>
            </DcLink>
            <div style={{ marginTop: "14px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              <div style={{ padding: "16px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
                <svg aria-hidden="true" viewBox="0 0 40 40" width="34" height="34" style={{ display: "block" }}>
                  <rect x="5" y="17" width="26" height="7" rx="2" fill="#D5DED6" />
                  <rect x="5" y="17" width="8" height="7" rx="2" fill="#E3B07A" />
                  <path d="M6 33 L34 7" stroke="#A84A38" strokeWidth="3.4" strokeLinecap="round" />
                </svg>
                <div style={{ marginTop: "10px", fontSize: "28px", fontWeight: "800", letterSpacing: "-.03em", lineHeight: "1" }}>
                  {"640"}
                </div>
                <div style={{ marginTop: "4px", color: "#4E6158", fontSize: "13.5px", fontWeight: "700", lineHeight: "1.3" }}>
                  {"batang tidak dihisap"}
                </div>
              </div>
              <div style={{ padding: "16px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
                <svg aria-hidden="true" viewBox="0 0 40 40" width="34" height="34" style={{ display: "block" }}>
                  <ellipse cx="20" cy="27" rx="13" ry="5" fill="#C99A2E" />
                  <rect x="7" y="18" width="26" height="9" fill="#C99A2E" />
                  <ellipse cx="20" cy="18" rx="13" ry="5" fill="#E3C17A" />
                  <ellipse cx="20" cy="12" rx="13" ry="5" fill="#F2D69A" transform="translate(0 -1)" />
                </svg>
                <div style={{ marginTop: "10px", fontSize: "28px", fontWeight: "800", letterSpacing: "-.03em", lineHeight: "1" }}>
                  {"Rp1,2 jt"}
                </div>
                <div style={{ marginTop: "4px", color: "#4E6158", fontSize: "13.5px", fontWeight: "700", lineHeight: "1.3" }}>
                  {"tetap di dompet"}
                </div>
              </div>
            </div>
            <div style={{ marginTop: "14px", padding: "18px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <div style={{ fontWeight: "800", fontSize: "17px" }}>
                {"Batang per hari"}
              </div>
              <div style={{ marginTop: "14px", display: "flex", alignItems: "flex-end", gap: "10px" }}>
                <div style={{ flex: "1", height: "110px" }}>
                  <svg aria-hidden="true" viewBox="0 0 300 110" width="100%" height="110" preserveAspectRatio="none" style={{ display: "block" }}>
                    <rect x="1.3" y="4.0" width="4.8" height="106.0" rx="2.2" fill="#2F8A5E" />
                    <rect x="8.8" y="12.8" width="4.8" height="97.2" rx="2.2" fill="#2F8A5E" />
                    <rect x="16.4" y="21.7" width="4.8" height="88.3" rx="2.2" fill="#2F8A5E" />
                    <rect x="23.9" y="30.5" width="4.8" height="79.5" rx="2.2" fill="#2F8A5E" />
                    <rect x="31.4" y="39.3" width="4.8" height="70.7" rx="2.2" fill="#2F8A5E" />
                    <rect x="38.9" y="48.2" width="4.8" height="61.8" rx="2.2" fill="#2F8A5E" />
                    <rect x="46.4" y="57.0" width="4.8" height="53.0" rx="2.2" fill="#2F8A5E" />
                    <rect x="53.9" y="65.8" width="4.8" height="44.2" rx="2.2" fill="#2F8A5E" />
                    <rect x="61.4" y="74.7" width="4.8" height="35.3" rx="2.2" fill="#2F8A5E" />
                    <rect x="68.8" y="83.5" width="4.8" height="26.5" rx="2.2" fill="#2F8A5E" />
                    <rect x="76.3" y="92.3" width="4.8" height="17.7" rx="2.2" fill="#2F8A5E" />
                    <rect x="83.8" y="101.2" width="4.8" height="8.8" rx="2.2" fill="#2F8A5E" />
                    <rect x="91.3" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="98.8" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="106.3" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="113.8" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="121.3" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="128.8" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="136.3" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="143.8" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="151.3" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="158.8" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="166.3" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="173.8" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="181.3" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="188.8" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="196.3" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="203.8" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="211.3" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="218.8" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="226.3" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="233.8" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="241.3" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="248.8" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="256.4" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="263.9" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="271.4" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="278.9" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="286.4" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                    <rect x="293.9" y="107.0" width="4.8" height="3.0" rx="2.2" fill="#B9DDC3" />
                  </svg>
                </div>
              </div>
              <div style={{ marginTop: "8px", display: "flex", color: "#6B7C73", fontSize: "13px", fontWeight: "700" }}>
                <span>
                  {"Hari 1: 16"}
                </span>
                <span style={{ flex: "1" }} />
                <span style={{ color: "#0B6E49" }}>
                  {"Hari ini: 0"}
                </span>
              </div>
            </div>
            <div style={{ marginTop: "14px", padding: "18px 20px 14px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <svg role="img" aria-label="Tonggak perjalanan" viewBox="0 0 310 74" width="100%" style={{ display: "block", overflow: "visible" }}>
                <path d="M16.0 26 H294.0" stroke="#D5DED6" strokeWidth="6" strokeLinecap="round" />
                <path d="M16.0 26 H155.0" stroke="#0B6E49" strokeWidth="6" strokeLinecap="round" />
                <circle cx="16.0" cy="26" r="13" fill="#0B6E49" stroke="#0B6E49" strokeWidth="3" />
                <path d="M16.0 26 l4 4 l7 -8" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" transform="translate(-5.5 0)" />
                <text x="16.0" y="62" textAnchor="middle" fontSize="13" fontWeight="800" fill="#13261E" fontFamily="Plus Jakarta Sans,sans-serif">
                  {"1"}
                </text>
                <circle cx="85.5" cy="26" r="13" fill="#0B6E49" stroke="#0B6E49" strokeWidth="3" />
                <path d="M85.5 26 l4 4 l7 -8" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" transform="translate(-5.5 0)" />
                <text x="85.5" y="62" textAnchor="middle" fontSize="13" fontWeight="800" fill="#13261E" fontFamily="Plus Jakarta Sans,sans-serif">
                  {"7"}
                </text>
                <circle cx="155.0" cy="26" r="13" fill="#0B6E49" stroke="#0B6E49" strokeWidth="3" />
                <path d="M155.0 26 l4 4 l7 -8" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" transform="translate(-5.5 0)" />
                <text x="155.0" y="62" textAnchor="middle" fontSize="13" fontWeight="800" fill="#13261E" fontFamily="Plus Jakarta Sans,sans-serif">
                  {"40"}
                </text>
                <circle cx="224.5" cy="26" r="13" fill="#FFFFFF" stroke="#D5DED6" strokeWidth="3" />
                <text x="224.5" y="62" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6B7C73" fontFamily="Plus Jakarta Sans,sans-serif">
                  {"100"}
                </text>
                <circle cx="294.0" cy="26" r="13" fill="#FFFFFF" stroke="#D5DED6" strokeWidth="3" />
                <text x="294.0" y="62" textAnchor="middle" fontSize="13" fontWeight="800" fill="#6B7C73" fontFamily="Plus Jakarta Sans,sans-serif">
                  {"1 thn"}
                </text>
                <circle cx="155.0" cy="26" r="15" fill="#E3C17A" opacity=".35" className="halo" />
                <circle cx="155.0" cy="26" r="7" fill="#C99A2E" stroke="#FFFFFF" strokeWidth="2.5" />
              </svg>
              <div style={{ marginTop: "6px", fontWeight: "800", fontSize: "16px" }}>
                {"60 hari lagi menuju 100."}
              </div>
            </div>
            <DcLink href="KartuBagikan.dc.html" style={{ marginTop: "22px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "56px", borderRadius: "28px", background: "#13261E", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "16px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                <path d="M12 3v12" />
                <path d="m7 8 5-5 5 5" />
                <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
              </svg>
              {"Bagikan perjalanan"}
            </DcLink>
            <p style={{ margin: "10px 0 0", textAlign: "center", color: "#6B7C73", fontSize: "13px" }}>
              {"Hanya Anda yang melihat, sampai Anda membagikannya."}
            </p>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
