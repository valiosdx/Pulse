// Generated from the design artboard KebijakanPrivasi.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './KebijakanPrivasi.css';

export default class KebijakanPrivasi extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="KebijakanPrivasi" title="Kebijakan Privasi" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ position: "relative" }}>
            <div role="img" aria-label="Kebijakan Privasi" style={{ position: "relative", height: "210px", background: "#E9E5F4", overflow: "hidden" }}>
              <svg aria-hidden="true" viewBox="0 0 390 210" width="390" height="210" style={{ position: "absolute", inset: "0", display: "block" }}>
                <circle className="halo" cx="270" cy="113" r="92" fill="#C9C0E6" opacity=".5" />
                <circle cx="270" cy="113" r="64" fill="#C9C0E6" opacity=".7" />
                <circle cx="-20" cy="240" r="120" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="14" />
              </svg>
              <span style={{ position: "absolute", left: "222px", top: "65px", width: "96px", height: "96px", borderRadius: "48px", background: "#FFFFFF", color: "#5D4E96", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 30px rgba(0,0,0,.12)" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
            </div>
            <DcLink href="BerandaTamu.dc.html" style={{ position: "absolute", left: "12px", top: "6px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
            <h1 style={{ position: "absolute", left: "20px", bottom: "22px", right: "170px", margin: "0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Kebijakan Privasi"}
            </h1>
          </div>
          <div style={{ padding: "18px 20px 40px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div className="naik" style={{ animationDelay: "0.00s", display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "18px", background: "#E2ECE3", color: "#0B6E49", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Yang disimpan"}
                </span>
                <span style={{ display: "block", marginTop: "2px", color: "#4E6158", fontSize: "14px", lineHeight: "1.35" }}>
                  {"Nama, email, dan jawaban Cek Diri."}
                </span>
              </span>
            </div>
            <div className="naik" style={{ animationDelay: "0.07s", display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "18px", background: "#F7EFD9", color: "#8A6412", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Jejak Tumbuh hanya untuk Anda"}
                </span>
                <span style={{ display: "block", marginTop: "2px", color: "#4E6158", fontSize: "14px", lineHeight: "1.35" }}>
                  {"Terlihat orang lain hanya bila Anda bagikan."}
                </span>
              </span>
            </div>
            <div className="naik" style={{ animationDelay: "0.14s", display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "18px", background: "#E9E5F4", color: "#5D4E96", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                </svg>
              </span>
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Tidak dijual"}
                </span>
                <span style={{ display: "block", marginTop: "2px", color: "#4E6158", fontSize: "14px", lineHeight: "1.35" }}>
                  {"Data tidak diberikan ke pihak lain untuk iklan."}
                </span>
              </span>
            </div>
            <div className="naik" style={{ animationDelay: "0.21s", display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "18px", background: "#FBE3DA", color: "#A84A38", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M3 6h18" />
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                </svg>
              </span>
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Bisa dihapus"}
                </span>
                <span style={{ display: "block", marginTop: "2px", color: "#4E6158", fontSize: "14px", lineHeight: "1.35" }}>
                  {"Minta hapus akun lewat Bantuan."}
                </span>
              </span>
            </div>
            <p style={{ margin: "12px 0 0", color: "#6B7C73", fontSize: "13px", textAlign: "center" }}>
              {"Ringkasan. Naskah lengkap sedang ditinjau."}
            </p>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
