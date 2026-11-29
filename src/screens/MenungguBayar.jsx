// Generated from the design artboard MenungguBayar.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './MenungguBayar.css';

export default class MenungguBayar extends DCLogic {
  state = { s: 23 * 3600 + 41 * 60 + 8, ok: false };
  componentDidMount() { this.t = setInterval(() => this.setState(st => ({ s: Math.max(0, st.s - 1) })), 1000); }
  componentWillUnmount() { clearInterval(this.t); clearTimeout(this.k); }
  renderVals() {
    const s = this.state.s, two = n => String(n).padStart(2, '0');
    return {
      sisa: two(Math.floor(s / 3600)) + ':' + two(Math.floor(s % 3600 / 60)) + ':' + two(s % 60),
      teksSalin: this.state.ok ? 'Tersalin' : 'Salin',
      salin: () => { this.setState({ ok: true }); clearTimeout(this.k); this.k = setTimeout(() => this.setState({ ok: false }), 2000); }
    };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="MenungguBayar" title="Menunggu pembayaran" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 150px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="Bayar.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 32px" }}>
            <svg role="img" aria-label="Jam pasir" viewBox="0 0 350 150" width="100%" style={{ display: "block", borderRadius: "26px" }}>
              <rect width="350" height="150" fill="#E6F0E2" />
              <rect y="124" width="350" height="26" fill="#C4DCC3" />
              <path d="M150 24 H200 M150 124 H200" stroke="#7A5A2E" strokeWidth="6" strokeLinecap="round" />
              <path d="M156 28 C156 60 175 66 175 74 C175 82 156 88 156 120 H194 C194 88 175 82 175 74 C175 66 194 60 194 28 Z" fill="#FFFFFF" stroke="#0B6E49" strokeWidth="3" strokeLinejoin="round" />
              <path d="M163 44 H187 C185 56 177 62 175 70 C173 62 165 56 163 44 Z" fill="#E3C17A" />
              <path d="M175 80 V110" stroke="#E3C17A" strokeWidth="2" strokeDasharray="2 4" style={{ animation: "kedip 1.6s ease-in-out infinite" }} />
              <path d="M162 120 Q175 104 188 120 Z" fill="#E3C17A" />
            </svg>
            <h1 style={{ margin: "22px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Menunggu pembayaran"}
            </h1>
            <div style={{ marginTop: "6px", color: "#4E6158" }}>
              {"Selesaikan dalam "}
              <span style={{ color: "#A84A38", fontWeight: "800", fontVariantNumeric: "tabular-nums" }}>
                {__v.sisa}
              </span>
            </div>
            <div style={{ marginTop: "20px", padding: "18px 20px", borderRadius: "22px", background: "#FFFFFF", border: "1px solid #D5DED6" }}>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#4E6158", fontSize: "14px" }}>
                <span>
                  {"Virtual account BSI"}
                </span>
                <span>
                  {"Rp249.000"}
                </span>
              </div>
              <div style={{ marginTop: "6px", display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ flex: "1", fontSize: "24px", fontWeight: "800", letterSpacing: ".03em", fontVariantNumeric: "tabular-nums" }}>
                  {"7009 0812 3456 789"}
                </span>
                <button onClick={__v.salin} style={{ flex: "none", minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1.5px solid #0B6E49", background: "transparent", color: "#0B6E49", fontWeight: "800" }}>
                  {__v.teksSalin}
                </button>
              </div>
            </div>
            <h2 style={{ margin: "26px 0 4px", fontSize: "18px", fontWeight: "800" }}>
              {"Caranya"}
            </h2>
            <ol style={{ listStyle: "none", margin: "0", padding: "0" }}>
              <li style={{ display: "grid", gridTemplateColumns: "30px minmax(0, 1fr)", gap: "12px", padding: "10px 0" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "14px", background: "#E2ECE3", color: "#0B5A3C", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"1"}
                </span>
                <span>
                  {"Buka aplikasi BSI atau m-banking lain."}
                </span>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "30px minmax(0, 1fr)", gap: "12px", padding: "10px 0" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "14px", background: "#E2ECE3", color: "#0B5A3C", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"2"}
                </span>
                <span>
                  {"Pilih Bayar, lalu Virtual Account."}
                </span>
              </li>
              <li style={{ display: "grid", gridTemplateColumns: "30px minmax(0, 1fr)", gap: "12px", padding: "10px 0" }}>
                <span style={{ width: "28px", height: "28px", borderRadius: "14px", background: "#E2ECE3", color: "#0B5A3C", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"3"}
                </span>
                <span>
                  {"Masukkan nomor di atas."}
                </span>
              </li>
            </ol>
          </div>
          {" "}
        </div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 26px", background: "#F2F5F0", borderTop: "1px solid #D5DED6" }}>
          <DcLink href="BayarBerhasil.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
            {"Cek status pembayaran"}
          </DcLink>
          <DcLink href="Bayar.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "44px", marginTop: "4px", fontWeight: "800", fontSize: "15px", textDecoration: "none" }}>
            {"Ganti cara bayar"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
