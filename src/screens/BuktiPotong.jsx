// Generated from the design artboard BuktiPotong.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './BuktiPotong.css';

export default class BuktiPotong extends DCLogic {
  state = { ok: false };
  renderVals() {
    const ok = this.state.ok;
    return { tSimpan: ok ? 'Tersimpan' : 'Simpan semua', simpan: () => this.setState({ ok: true }),
      gSimpan: { marginTop: 24, width: '100%', minHeight: 56, borderRadius: 28, border: 0, background: ok ? '#E2ECE3' : '#0B6E49', color: ok ? '#0B6E49' : '#FFFFFF', fontWeight: 800, fontSize: 17, transition: 'background .3s' } };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="BuktiPotong" title="Bukti potong pajak" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="Pencairan.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Pencairan"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 40px" }}>
            <h1 style={{ margin: "4px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Bukti potong pajak"}
            </h1>
            <div style={{ marginTop: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <div className="naik" style={{ animationDelay: "0.00s", position: "relative", padding: "18px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ flex: "none", width: "44px", height: "52px", borderRadius: "8px", background: "#F7EFD9", color: "#8A6412", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                      <path d="M10 13h4M10 17h4" />
                    </svg>
                  </span>
                  <span style={{ flex: "1" }}>
                    <span style={{ display: "block", fontWeight: "800", fontSize: "17px" }}>
                      {"Oktober 2026"}
                    </span>
                    <span style={{ display: "block", color: "#4E6158", fontSize: "14px" }}>
                      {"Dicairkan Rp143.212"}
                    </span>
                  </span>
                </div>
                <svg aria-hidden="true" viewBox="0 0 300 64" width="100%" height="64" style={{ display: "block", marginTop: "12px" }}>
                  <rect x="0" y="4" width="180" height="8" rx="4" fill="#E9EEE9" />
                  <rect x="0" y="22" width="240" height="8" rx="4" fill="#E9EEE9" />
                  <rect x="0" y="40" width="140" height="8" rx="4" fill="#E9EEE9" />
                  <circle cx="270" cy="34" r="22" fill="none" stroke="#0B6E49" strokeWidth="3" strokeDasharray="4 4" opacity=".6" />
                  <path d="M260 34 l7 7 l13 -14" fill="none" stroke="#0B6E49" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
                </svg>
              </div>
              <div className="naik" style={{ animationDelay: "0.10s", position: "relative", padding: "18px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ flex: "none", width: "44px", height: "52px", borderRadius: "8px", background: "#F7EFD9", color: "#8A6412", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                      <path d="M10 13h4M10 17h4" />
                    </svg>
                  </span>
                  <span style={{ flex: "1" }}>
                    <span style={{ display: "block", fontWeight: "800", fontSize: "17px" }}>
                      {"September 2026"}
                    </span>
                    <span style={{ display: "block", color: "#4E6158", fontSize: "14px" }}>
                      {"Dicairkan Rp121.006"}
                    </span>
                  </span>
                </div>
                <svg aria-hidden="true" viewBox="0 0 300 64" width="100%" height="64" style={{ display: "block", marginTop: "12px" }}>
                  <rect x="0" y="4" width="180" height="8" rx="4" fill="#E9EEE9" />
                  <rect x="0" y="22" width="240" height="8" rx="4" fill="#E9EEE9" />
                  <rect x="0" y="40" width="140" height="8" rx="4" fill="#E9EEE9" />
                  <circle cx="270" cy="34" r="22" fill="none" stroke="#0B6E49" strokeWidth="3" strokeDasharray="4 4" opacity=".6" />
                  <path d="M260 34 l7 7 l13 -14" fill="none" stroke="#0B6E49" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity=".7" />
                </svg>
              </div>
            </div>
            <button onClick={__v.simpan} style={__v.gSimpan}>
              {__v.tSimpan}
            </button>
            <p style={{ margin: "10px 0 0", textAlign: "center", color: "#6B7C73", fontSize: "13px" }}>
              {"Dari data pajak di Rekening dan Data Pajak."}
            </p>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
