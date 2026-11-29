// Generated from the design artboard RingkasanPesanan.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './RingkasanPesanan.css';

export default class RingkasanPesanan extends DCLogic {
  state = { on: false };
  renderVals() { return { kode: this.state.on ? 'FARIS' : '', dipakai: this.state.on, pakai: () => this.setState({ on: true }) }; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="RingkasanPesanan" title="Ringkasan pesanan" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 110px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="Akses.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 32px" }}>
            <h1 style={{ margin: "0px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Ringkasan pesanan"}
            </h1>
            <div style={{ marginTop: "20px", display: "flex", gap: "14px", alignItems: "center", padding: "14px", borderRadius: "22px", background: "#FFFFFF", border: "1px solid #D5DED6" }}>
              <span aria-hidden="true" style={{ flex: "none", display: "block", width: "76px", height: "76px", borderRadius: "16px", overflow: "hidden" }}>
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
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "800", fontSize: "17px", lineHeight: "1.25" }}>
                  {"Introvert Content Creator"}
                </span>
                <span style={{ display: "block", color: "#4E6158", fontSize: "15px" }}>
                  {"Program Reguler, 49 hari"}
                </span>
              </span>
            </div>
            <div style={{ marginTop: "14px", display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "36px", padding: "0 12px", borderRadius: "18px", background: "#E2ECE3", color: "#0B5A3C", fontWeight: "700", fontSize: "14px" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {"7 audio"}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "36px", padding: "0 12px", borderRadius: "18px", background: "#E2ECE3", color: "#0B5A3C", fontWeight: "700", fontSize: "14px" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {"12 video kelas"}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "36px", padding: "0 12px", borderRadius: "18px", background: "#E2ECE3", color: "#0B5A3C", fontWeight: "700", fontSize: "14px" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {"aksi harian"}
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "36px", padding: "0 12px", borderRadius: "18px", background: "#E2ECE3", color: "#0B5A3C", fontWeight: "700", fontSize: "14px" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                {"Cek Diri"}
              </span>
            </div>
            <label style={{ display: "block", marginTop: "26px" }}>
              <span style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "8px" }}>
                {"Kode promo"}
              </span>
              <span style={{ display: "flex", gap: "8px" }}>
                <input type="text" defaultValue={__v.kode} placeholder="Kalau ada" style={{ flex: "1", minWidth: "0", boxSizing: "border-box", minHeight: "52px", padding: "0 16px", borderRadius: "16px", border: "1px solid #C9D5CB", background: "#FFFFFF", color: "#13261E", fontSize: "16px" }} />
                <button onClick={__v.pakai} style={{ flex: "none", minHeight: "52px", padding: "0 18px", borderRadius: "16px", border: "1.5px solid #0B6E49", background: "transparent", color: "#0B6E49", fontWeight: "800" }}>
                  {"Pakai"}
                </button>
              </span>
            </label>
            <dl style={{ margin: "26px 0 0", paddingTop: "6px", borderTop: "1px solid #D5DED6" }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0" }}>
                <dt style={{ color: "#4E6158" }}>
                  {"Harga program"}
                </dt>
                <dd style={{ margin: "0" }}>
                  {"Rp249.000"}
                </dd>
              </div>
              {__v.dipakai ? (
                <>
                  <div style={{ marginTop: "10px", display: "flex", alignItems: "center", gap: "8px", color: "#0B6E49", fontWeight: "800", fontSize: "15px" }}>
                    <span style={{ width: "24px", height: "24px", borderRadius: "12px", background: "#0B6E49", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    {"Kode mitra FARIS dipakai"}
                  </div>
                </>
              ) : null}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0" }}>
                <dt style={{ color: "#4E6158" }}>
                  {"Biaya layanan"}
                </dt>
                <dd style={{ margin: "0" }}>
                  {"Rp0"}
                </dd>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "12px 0", borderTop: "1px solid #D5DED6" }}>
                <dt style={{ fontWeight: "800" }}>
                  {"Total"}
                </dt>
                <dd style={{ margin: "0", fontSize: "24px", fontWeight: "800" }}>
                  {"Rp249.000"}
                </dd>
              </div>
            </dl>
            <p style={{ margin: "6px 0 0", color: "#4E6158", fontSize: "15px" }}>
              {"Sekali bayar, tanpa langganan."}
            </p>
          </div>
          {" "}
        </div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 26px", background: "#F2F5F0", borderTop: "1px solid #D5DED6" }}>
          <DcLink href="Bayar.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
            {"Bayar Rp249.000"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
