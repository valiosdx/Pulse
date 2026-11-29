// Generated from the design artboard SyaratMitra.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './SyaratMitra.css';

export default class SyaratMitra extends DCLogic {
  state = { ok: false };
  renderVals() {
    const ok = this.state.ok;
    return { ok, tukar: () => this.setState({ ok: !ok }),
      kotak: { flex: 'none', width: 24, height: 24, borderRadius: 7, border: ok ? 0 : '2px solid #8FA89A', background: ok ? '#0B6E49' : '#FFFFFF', color: ok ? '#FFFFFF' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box' },
      gGabung: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 56, borderRadius: 28, background: ok ? '#0B6E49' : '#C9D5CB', color: '#FFFFFF', textDecoration: 'none', fontWeight: 800, fontSize: 17, pointerEvents: ok ? 'auto' : 'none' } };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="SyaratMitra" title="Syarat Mitra" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 110px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="Mitra.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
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
              {"Aturan main"}
            </h1>
            <ol style={{ listStyle: "none", margin: "12px 0 0", padding: "0" }}>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #D5DED6" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#F7EFD9", color: "#7A5A12", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"1"}
                </span>
                <span style={{ fontWeight: "700", lineHeight: "1.35" }}>
                  {"Gratis, satu tingkat"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #D5DED6" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#F7EFD9", color: "#7A5A12", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"2"}
                </span>
                <span style={{ fontWeight: "700", lineHeight: "1.35" }}>
                  {"Sebutkan bahwa Anda dapat komisi"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #D5DED6" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#F7EFD9", color: "#7A5A12", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"3"}
                </span>
                <span style={{ fontWeight: "700", lineHeight: "1.35" }}>
                  {"Ceritakan pengalaman sendiri, tanpa janji hasil"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #D5DED6" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#F7EFD9", color: "#7A5A12", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"4"}
                </span>
                <span style={{ fontWeight: "700", lineHeight: "1.35" }}>
                  {"Pakai materi yang sudah ditinjau"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px", borderBottom: "1px solid #D5DED6" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#F7EFD9", color: "#7A5A12", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"5"}
                </span>
                <span style={{ fontWeight: "700", lineHeight: "1.35" }}>
                  {"Komisi cair sebulan sekali, mulai Rp100.000"}
                </span>
              </li>
              <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "56px" }}>
                <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#F7EFD9", color: "#7A5A12", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {"6"}
                </span>
                <span style={{ fontWeight: "700", lineHeight: "1.35" }}>
                  {"Data pembeli tetap rahasia"}
                </span>
              </li>
            </ol>
            <button role="checkbox" aria-checked={__v.ok} onClick={__v.tukar} style={{ marginTop: "20px", display: "flex", alignItems: "center", gap: "12px", width: "100%", padding: "16px", borderRadius: "18px", border: "1px solid #D5DED6", background: "#FFFFFF", color: "#13261E", textAlign: "left", fontSize: "15px", lineHeight: "1.45" }}>
              <span style={__v.kotak}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <span>
                {"Saya setuju dengan aturan ini dan akad ju'alah."}
              </span>
            </button>
          </div>
          {" "}
        </div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 26px", background: "#F2F5F0", borderTop: "1px solid #D5DED6" }}>
          <DcLink href="DasborMitra.dc.html" style={__v.gGabung}>
            {"Setuju dan gabung"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
