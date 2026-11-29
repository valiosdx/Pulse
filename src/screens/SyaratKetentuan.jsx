// Generated from the design artboard SyaratKetentuan.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './SyaratKetentuan.css';

export default class SyaratKetentuan extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="SyaratKetentuan" title="Syarat dan Ketentuan" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ position: "relative" }}>
            <div role="img" aria-label="Syarat dan Ketentuan" style={{ position: "relative", height: "210px", background: "#E2ECE3", overflow: "hidden" }}>
              <svg aria-hidden="true" viewBox="0 0 390 210" width="390" height="210" style={{ position: "absolute", inset: "0", display: "block" }}>
                <circle className="halo" cx="270" cy="113" r="92" fill="#B9D9C0" opacity=".5" />
                <circle cx="270" cy="113" r="64" fill="#B9D9C0" opacity=".7" />
                <circle cx="-20" cy="240" r="120" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="14" />
              </svg>
              <span style={{ position: "absolute", left: "222px", top: "65px", width: "96px", height: "96px", borderRadius: "48px", background: "#FFFFFF", color: "#0B6E49", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 30px rgba(0,0,0,.12)" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                  <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                  <path d="M10 13h4M10 17h4" />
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
              {"Syarat dan Ketentuan"}
            </h1>
          </div>
          <div style={{ padding: "18px 20px 40px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div className="naik" style={{ animationDelay: "0.00s", display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "18px", background: "#E9E5F4", color: "#5D4E96", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Satu akun untuk satu orang"}
                </span>
                <span style={{ display: "block", marginTop: "2px", color: "#4E6158", fontSize: "14px", lineHeight: "1.35" }}>
                  {"Bisa dipakai di tiga HP."}
                </span>
              </span>
            </div>
            <div className="naik" style={{ animationDelay: "0.07s", display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "18px", background: "#F7EFD9", color: "#8A6412", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </span>
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Member aktif sesuai paket"}
                </span>
                <span style={{ display: "block", marginTop: "2px", color: "#4E6158", fontSize: "14px", lineHeight: "1.35" }}>
                  {"Perpanjangan bisa dihentikan kapan saja."}
                </span>
              </span>
            </div>
            <div className="naik" style={{ animationDelay: "0.14s", display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "18px", background: "#FBE3DA", color: "#A84A38", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </span>
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Pendamping, bukan pengganti dokter"}
                </span>
                <span style={{ display: "block", marginTop: "2px", color: "#4E6158", fontSize: "14px", lineHeight: "1.35" }}>
                  {"Untuk keluhan berat, temui tenaga kesehatan."}
                </span>
              </span>
            </div>
            <div className="naik" style={{ animationDelay: "0.21s", display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "18px", background: "#E2ECE3", color: "#0B6E49", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                  <circle cx="7" cy="17" r="2" />
                  <path d="M9 17h6" />
                  <circle cx="17" cy="17" r="2" />
                </svg>
              </span>
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Jangan didengar saat berkendara"}
                </span>
              </span>
            </div>
            <div className="naik" style={{ animationDelay: "0.28s", display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "18px", background: "#F7EFD9", color: "#8A6412", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M11 17h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 19" />
                  <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
                  <path d="m2 16 6 6" />
                  <circle cx="16" cy="9" r="2.9" />
                  <circle cx="6" cy="5" r="3" />
                </svg>
              </span>
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Mitra tanpa janji penghasilan"}
                </span>
                <span style={{ display: "block", marginTop: "2px", color: "#4E6158", fontSize: "14px", lineHeight: "1.35" }}>
                  {"Akadnya ju'alah."}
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
