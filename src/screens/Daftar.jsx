// Generated from the design artboard Daftar.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Daftar.css';

export default class Daftar extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Daftar" title="Daftar" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ position: "relative", height: "230px", overflow: "hidden", borderRadius: "0 0 32px 32px", background: "#0A2A1E" }}>
            <svg role="img" aria-label="Tunas kecil di depan bulan" viewBox="0 0 390 230" width="390" height="230" style={{ display: "block" }}>
              <circle cx="62" cy="54" r="1.6" fill="#F2E6C6" opacity=".75" />
              <circle cx="118" cy="96" r="1.2" fill="#F2E6C6" opacity=".75" />
              <circle cx="300" cy="60" r="1.6" fill="#F2E6C6" opacity=".75" />
              <circle cx="334" cy="118" r="1.2" fill="#F2E6C6" opacity=".75" />
              <circle cx="220" cy="30" r="1.2" fill="#F2E6C6" opacity=".75" />
              <circle cx="195" cy="128" r="58" fill="#F2E9D2" />
              <rect y="184" width="390" height="46" fill="#0F4A35" />
              <g transform="translate(195 186)">
                <g className="goyang">
                  <path d="M0 0 C1 -14 -1 -26 0 -40" stroke="#2F8A5E" strokeWidth="5" strokeLinecap="round" fill="none" />
                  <path d="M0 -30 Q-22 -32 -30 -54 Q-8 -50 0 -30 Z" fill="#44A477" />
                  <path d="M0 -34 Q22 -36 30 -58 Q8 -54 0 -34 Z" fill="#6FBF8E" />
                </g>
              </g>
            </svg>
            <DcLink href="BerandaTamu.dc.html" style={{ position: "absolute", left: "12px", top: "6px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#F4EEDC", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "26px 24px 36px" }}>
            <h1 style={{ margin: "0px 0 0", fontSize: "30px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Buat akun"}
            </h1>
            <p style={{ margin: "8px 0 0", color: "#4E6158", fontSize: "16px" }}>
              {"Gratis. Langsung bisa dengar audio Ibadah."}
            </p>
            <label style={{ display: "block", marginTop: "22px" }}>
              <span style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "8px" }}>
                {"Nama panggilan"}
              </span>
              <input type="text" autoComplete="given-name" placeholder="Misalnya Faris" style={{ width: "100%", boxSizing: "border-box", minHeight: "56px", padding: "0 18px", borderRadius: "16px", border: "1px solid #C9D5CB", background: "#FFFFFF", color: "#13261E", fontSize: "16px" }} />
            </label>
            <label style={{ display: "block", marginTop: "16px" }}>
              <span style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "8px" }}>
                {"Email"}
              </span>
              <input type="email" autoComplete="email" placeholder="nama@email.com" style={{ width: "100%", boxSizing: "border-box", minHeight: "56px", padding: "0 18px", borderRadius: "16px", border: "1px solid #C9D5CB", background: "#FFFFFF", color: "#13261E", fontSize: "16px" }} />
            </label>
            <label style={{ display: "block", marginTop: "16px" }}>
              <span style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "8px" }}>
                {"Password"}
              </span>
              <input type="password" autoComplete="new-password" placeholder="Minimal 8 karakter" style={{ width: "100%", boxSizing: "border-box", minHeight: "56px", padding: "0 18px", borderRadius: "16px", border: "1px solid #C9D5CB", background: "#FFFFFF", color: "#13261E", fontSize: "16px" }} />
            </label>
            <div style={{ marginTop: "22px" }}>
              <DcLink href="Main.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
                {"Daftar"}
              </DcLink>
            </div>
            <p style={{ margin: "14px 0 0", color: "#4E6158", fontSize: "13px", textAlign: "center" }}>
              {"Dengan mendaftar, Anda setuju dengan Syarat dan Kebijakan Privasi."}
            </p>
            <p style={{ margin: "18px 0 0", textAlign: "center", color: "#4E6158" }}>
              {"Sudah punya akun? "}
              <DcLink href="Masuk.dc.html" style={{ fontWeight: "800", textDecoration: "none" }}>
                {"Masuk"}
              </DcLink>
            </p>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
