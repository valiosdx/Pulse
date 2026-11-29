// Generated from the design artboard RekeningPajak.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './RekeningPajak.css';

export default class RekeningPajak extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="RekeningPajak" title="Rekening dan data pajak" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 110px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="DasborMitra.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Mitra"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 32px" }}>
            <h1 style={{ margin: "0px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Rekening dan data pajak"}
            </h1>
            <label style={{ display: "block", marginTop: "22px" }}>
              <span style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "8px" }}>
                {"Bank atau e-wallet"}
              </span>
              <select style={{ width: "100%", boxSizing: "border-box", minHeight: "56px", padding: "0 16px", borderRadius: "16px", border: "1px solid #C9D5CB", background: "#FFFFFF", color: "#13261E", fontSize: "16px" }}>
                <option>
                  {"BSI"}
                </option>
                <option>
                  {"BRI"}
                </option>
                <option>
                  {"Mandiri"}
                </option>
                <option>
                  {"BNI"}
                </option>
                <option>
                  {"BCA"}
                </option>
                <option>
                  {"DANA"}
                </option>
                <option>
                  {"GoPay"}
                </option>
              </select>
            </label>
            <label style={{ display: "block", marginTop: "16px" }}>
              <span style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "8px" }}>
                {"Nomor rekening"}
              </span>
              <input type="text" defaultValue="7120004321" placeholder="Contoh 7123456789" style={{ width: "100%", boxSizing: "border-box", minHeight: "56px", padding: "0 18px", borderRadius: "16px", border: "1px solid #C9D5CB", background: "#FFFFFF", color: "#13261E", fontSize: "16px" }} />
            </label>
            <label style={{ display: "block", marginTop: "16px" }}>
              <span style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "8px" }}>
                {"Nama pemilik rekening"}
              </span>
              <input type="text" autoComplete="name" defaultValue="Faris" placeholder="Sesuai buku tabungan" style={{ width: "100%", boxSizing: "border-box", minHeight: "56px", padding: "0 18px", borderRadius: "16px", border: "1px solid #C9D5CB", background: "#FFFFFF", color: "#13261E", fontSize: "16px" }} />
            </label>
            <h2 style={{ margin: "30px 0 0px", fontSize: "18px", fontWeight: "800" }}>
              {"Data pajak"}
            </h2>
            <label style={{ display: "block", marginTop: "10px" }}>
              <span style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "8px" }}>
                {"NIK atau NPWP"}
              </span>
              <input type="text" placeholder="16 digit" style={{ width: "100%", boxSizing: "border-box", minHeight: "56px", padding: "0 18px", borderRadius: "16px", border: "1px solid #C9D5CB", background: "#FFFFFF", color: "#13261E", fontSize: "16px" }} />
            </label>
            <div style={{ marginTop: "16px", display: "flex", gap: "12px", alignItems: "flex-start", padding: "16px", borderRadius: "18px", background: "#E2ECE3", color: "#0B5A3C", fontSize: "14px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <span>
                {"Data Anda disimpan aman."}
              </span>
            </div>
          </div>
          {" "}
        </div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 26px", background: "#F2F5F0", borderTop: "1px solid #D5DED6" }}>
          <DcLink href="DasborMitra.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
            {"Simpan"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
