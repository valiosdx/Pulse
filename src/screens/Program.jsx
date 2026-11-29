// Generated from the design artboard Program.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Program.css';

export default class Program extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Program" title="Halaman Program: Introvert Content Creator" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 104px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ position: "relative", height: "220px", overflow: "hidden" }}>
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
            <DcLink href="DaftarProgram.dc.html" style={{ position: "absolute", left: "12px", top: "6px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "22px 20px 32px" }}>
            <h1 style={{ margin: "0px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Introvert Content Creator"}
            </h1>
            <p style={{ margin: "8px 0 0", color: "#13261E", fontSize: "18px" }}>
              {"Introvert juga bisa FYP. Cukup HP dan gaya sendiri."}
            </p>
            <div style={{ marginTop: "20px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px" }}>
              <div style={{ padding: "12px 4px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #D5DED6", textAlign: "center" }}>
                <div style={{ fontSize: "22px", fontWeight: "800", lineHeight: "1.1" }}>
                  {"49"}
                </div>
                <div style={{ color: "#4E6158", fontSize: "13px" }}>
                  {"hari"}
                </div>
              </div>
              <div style={{ padding: "12px 4px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #D5DED6", textAlign: "center" }}>
                <div style={{ fontSize: "22px", fontWeight: "800", lineHeight: "1.1" }}>
                  {"7"}
                </div>
                <div style={{ color: "#4E6158", fontSize: "13px" }}>
                  {"audio"}
                </div>
              </div>
              <div style={{ padding: "12px 4px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #D5DED6", textAlign: "center" }}>
                <div style={{ fontSize: "22px", fontWeight: "800", lineHeight: "1.1" }}>
                  {"12"}
                </div>
                <div style={{ color: "#4E6158", fontSize: "13px" }}>
                  {"video kelas"}
                </div>
              </div>
            </div>
            <h2 style={{ margin: "30px 0 2px", fontSize: "18px", fontWeight: "800" }}>
              {"Satu audio tiap minggu"}
            </h2>
            <ol style={{ listStyle: "none", margin: "0", padding: "0" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #D5DED6" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#B4637A", color: "#FFFFFF", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"1"}
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "700" }}>
                  {"Introvert Juga Bisa FYP"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #D5DED6" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#7C6BB0", color: "#FFFFFF", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"2"}
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "700" }}>
                  {"Pede di Depan Kamera"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #D5DED6" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#B4637A", color: "#FFFFFF", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"3"}
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "700" }}>
                  {"Ide Mengalir Deras"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #D5DED6" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#9A5B8D", color: "#FFFFFF", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"4"}
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "700" }}>
                  {"Konsisten Itu Ringan"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #D5DED6" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#4B8B56", color: "#FFFFFF", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"5"}
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "700" }}>
                  {"Tulus Berkarya"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #D5DED6" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#8B5D38", color: "#FFFFFF", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"6"}
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "700" }}>
                  {"Adem Hadapi Komentar Julid"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#8B5D38", color: "#FFFFFF", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"7"}
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "700" }}>
                  {"Pantang Menyerah Saat Sepi"}
                </span>
              </li>
            </ol>
          </div>
          {" "}
        </div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 22px", background: "#F2F5F0", borderTop: "1px solid #D5DED6", display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{ flex: "1", minWidth: "0" }}>
            <div style={{ fontWeight: "800", fontSize: "18px" }}>
              {"Rp249.000"}
            </div>
            <div style={{ color: "#4E6158", fontSize: "14px" }}>
              {"sekali bayar"}
            </div>
          </div>
          <DcLink href="Akses.dc.html" style={{ flex: "none", minHeight: "56px", padding: "0 26px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", display: "flex", alignItems: "center", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
            {"Pilih akses"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
