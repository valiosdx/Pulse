// Generated from the design artboard Pencairan.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Pencairan.css';

export default class Pencairan extends DCLogic {
  state = { done: false };
  renderVals() { return { belum: !this.state.done, sudah: this.state.done, cairkan: () => this.setState({ done: true }) }; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Pencairan" title="Pencairan" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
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
              {"Pencairan"}
            </h1>
            {__v.belum ? (
              <>
                <div>
                  <div style={{ marginTop: "6px", color: "#4E6158" }}>
                    {"Siap cair"}
                  </div>
                  <div style={{ fontSize: "42px", lineHeight: "1.05", fontWeight: "800", letterSpacing: "-.025em" }}>
                    {"Rp365.512"}
                  </div>
                  <DcLink href="RekeningPajak.dc.html" style={{ marginTop: "18px", display: "flex", alignItems: "center", gap: "14px", padding: "14px 16px", borderRadius: "20px", background: "#FFFFFF", border: "1px solid #D5DED6", color: "#13261E", textDecoration: "none" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#E2ECE3", color: "#0B6E49", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                        <path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M12 3 2 8h20Z" />
                      </svg>
                    </span>
                    <span style={{ flex: "1", minWidth: "0" }}>
                      <span style={{ display: "block", fontWeight: "700" }}>
                        {"BSI, •••• 4321"}
                      </span>
                      <span style={{ display: "block", color: "#4E6158", fontSize: "14px" }}>
                        {"atas nama Faris"}
                      </span>
                    </span>
                    <span style={{ color: "#0B6E49", fontWeight: "800", fontSize: "15px" }}>
                      {"Ubah"}
                    </span>
                  </DcLink>
                  <p style={{ margin: "14px 0 0", color: "#4E6158", fontSize: "15px" }}>
                    {"Cair sebulan sekali, minimal Rp100.000."}
                  </p>
                  <h2 style={{ margin: "30px 0 2px", fontSize: "18px", fontWeight: "800" }}>
                    {"Riwayat"}
                  </h2>
                  <ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
                    <li style={{ display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: "64px", borderBottom: "1px solid #D5DED6" }}>
                      <span>
                        <span style={{ display: "block", fontWeight: "700" }}>
                          {"Oktober 2026"}
                        </span>
                        <DcLink href="BuktiPotong.dc.html" style={{ minHeight: "32px", padding: "0", border: "0", background: "none", color: "#0B6E49", fontWeight: "700", fontSize: "14px", display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
                          {"Bukti potong pajak"}
                        </DcLink>
                      </span>
                      <span style={{ fontWeight: "800" }}>
                        {"Rp143.212"}
                      </span>
                    </li>
                    <li style={{ display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: "64px" }}>
                      <span>
                        <span style={{ display: "block", fontWeight: "700" }}>
                          {"September 2026"}
                        </span>
                        <DcLink href="BuktiPotong.dc.html" style={{ minHeight: "32px", padding: "0", border: "0", background: "none", color: "#0B6E49", fontWeight: "700", fontSize: "14px", display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
                          {"Bukti potong pajak"}
                        </DcLink>
                      </span>
                      <span style={{ fontWeight: "800" }}>
                        {"Rp121.006"}
                      </span>
                    </li>
                  </ul>
                </div>
              </>
            ) : null}
            {__v.sudah ? (
              <>
                <div style={{ paddingTop: "10px" }}>
                  <svg role="img" aria-label="Pohon kurma berbuah" viewBox="0 0 350 180" width="100%" style={{ display: "block", borderRadius: "28px" }}>
                    <rect width="350" height="180" fill="#F7EFD9" />
                    <circle cx="175" cy="120" r="56" fill="#F6D98A" />
                    <ellipse cx="175" cy="214" rx="240" ry="60" fill="#E6D8AE" />
                    <g transform="translate(127 30) scale(0.8)">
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
                  <h1 style={{ margin: "22px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
                    {"Permintaan diterima."}
                  </h1>
                  <p style={{ margin: "8px 0 0", color: "#4E6158", fontSize: "16px" }}>
                    {"Dikirim ke BSI •••• 4321."}
                  </p>
                </div>
              </>
            ) : null}
            <p style={{ margin: "26px 0 0", color: "#4E6158", fontSize: "13px", textAlign: "center" }}>
              {"Tanpa janji penghasilan; hasil ikhtiar di tangan Allah."}
            </p>
          </div>
          {" "}
        </div>
        {__v.belum ? (
          <>
            <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 26px", background: "#F2F5F0", borderTop: "1px solid #D5DED6" }}>
              <button onClick={__v.cairkan} style={{ width: "100%", minHeight: "56px", borderRadius: "28px", border: "0", background: "#0B6E49", color: "#FFFFFF", fontWeight: "800", fontSize: "17px" }}>
                {"Cairkan Rp365.512"}
              </button>
            </div>
          </>
        ) : null}
        {__v.sudah ? (
          <>
            <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 26px", background: "#F2F5F0", borderTop: "1px solid #D5DED6" }}>
              <DcLink href="DasborMitra.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
                {"Kembali ke dasbor"}
              </DcLink>
            </div>
          </>
        ) : null}
        {" "}
      </Screen>
    );
  }
}
