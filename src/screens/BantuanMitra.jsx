// Generated from the design artboard BantuanMitra.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './BantuanMitra.css';

export default class BantuanMitra extends DCLogic {
  state = { o: 0 };
  renderVals() {
    const q = i => { const b = this.state.o === i; return { buka: b, tukar: () => this.setState({ o: b ? -1 : i }),
      ikon: { flex: 'none', width: 28, height: 28, borderRadius: 14, background: '#E2ECE3', color: '#0B6E49', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 20, transform: b ? 'rotate(45deg)' : 'none', transition: 'transform .2s' } }; };
    return { q0: q(0), q1: q(1), q2: q(2) };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="BantuanMitra" title="Bantuan: Mitra Mashraf" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ position: "relative" }}>
            <div role="img" aria-label="Mitra Mashraf" style={{ position: "relative", height: "220px", background: "#FBE3DA", overflow: "hidden" }}>
              <svg aria-hidden="true" viewBox="0 0 390 220" width="390" height="220" style={{ position: "absolute", inset: "0", display: "block" }}>
                <circle className="halo" cx="270" cy="118" r="92" fill="#F2C4B4" opacity=".5" />
                <circle cx="270" cy="118" r="64" fill="#F2C4B4" opacity=".7" />
                <circle cx="-20" cy="250" r="120" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="14" />
              </svg>
              <span style={{ position: "absolute", left: "222px", top: "70px", width: "96px", height: "96px", borderRadius: "48px", background: "#FFFFFF", color: "#A84A38", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 30px rgba(0,0,0,.12)" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M11 17h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 19" />
                  <path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
                  <path d="m2 16 6 6" />
                  <circle cx="16" cy="9" r="2.9" />
                  <circle cx="6" cy="5" r="3" />
                </svg>
              </span>
            </div>
            <DcLink href="Bantuan.dc.html" style={{ position: "absolute", left: "12px", top: "6px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Bantuan"}
              </span>
            </DcLink>
            <h1 style={{ position: "absolute", left: "20px", bottom: "22px", right: "180px", margin: "0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Mitra Mashraf"}
            </h1>
          </div>
          <div style={{ padding: "18px 20px 40px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div className="naik" style={{ animationDelay: "0.00s", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)", overflow: "hidden" }}>
              <button onClick={__v.q0?.tukar} aria-expanded={__v.q0?.buka} style={{ display: "flex", alignItems: "center", gap: "14px", width: "100%", minHeight: "76px", padding: "12px 14px", border: "0", background: "none", color: "#13261E", textAlign: "left" }}>
                <span style={{ flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#FBE3DA", color: "#A84A38", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <circle cx="8" cy="8" r="6" />
                    <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
                    <path d="M7 6h1v4" />
                    <path d="m16.71 13.88.7.71-2.82 2.82" />
                  </svg>
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "800", fontSize: "16px", lineHeight: "1.3" }}>
                  {"Kapan komisi cair?"}
                </span>
                <span style={__v.q0?.ikon}>
                  {"+"}
                </span>
              </button>
              {__v.q0?.buka ? (
                <>
                  <div style={{ padding: "0 16px 16px 76px" }}>
                    <p style={{ margin: "0", color: "#4E6158", fontSize: "15px", lineHeight: "1.5" }}>
                      {"Sebulan sekali, mulai Rp100.000."}
                    </p>
                    <DcLink href="Pencairan.dc.html" style={{ marginTop: "10px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", color: "#0B6E49", fontWeight: "800", textDecoration: "none" }}>
                      {"Buka Pencairan "}
                      <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none", color: "#0B6E49" }}>
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </DcLink>
                  </div>
                </>
              ) : null}
            </div>
            <div className="naik" style={{ animationDelay: "0.08s", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)", overflow: "hidden" }}>
              <button onClick={__v.q1?.tukar} aria-expanded={__v.q1?.buka} style={{ display: "flex", alignItems: "center", gap: "14px", width: "100%", minHeight: "76px", padding: "12px 14px", border: "0", background: "none", color: "#13261E", textAlign: "left" }}>
                <span style={{ flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#FBE3DA", color: "#A84A38", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                    <path d="M10 13h4M10 17h4" />
                  </svg>
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "800", fontSize: "16px", lineHeight: "1.3" }}>
                  {"Boleh promosi dengan kalimat sendiri?"}
                </span>
                <span style={__v.q1?.ikon}>
                  {"+"}
                </span>
              </button>
              {__v.q1?.buka ? (
                <>
                  <div style={{ padding: "0 16px 16px 76px" }}>
                    <p style={{ margin: "0", color: "#4E6158", fontSize: "15px", lineHeight: "1.5" }}>
                      {"Boleh, ceritakan pengalaman sendiri tanpa janji hasil."}
                    </p>
                    <DcLink href="SyaratMitra.dc.html" style={{ marginTop: "10px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", color: "#0B6E49", fontWeight: "800", textDecoration: "none" }}>
                      {"Baca aturan main "}
                      <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none", color: "#0B6E49" }}>
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </DcLink>
                  </div>
                </>
              ) : null}
            </div>
            <div className="naik" style={{ animationDelay: "0.16s", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)", overflow: "hidden" }}>
              <button onClick={__v.q2?.tukar} aria-expanded={__v.q2?.buka} style={{ display: "flex", alignItems: "center", gap: "14px", width: "100%", minHeight: "76px", padding: "12px 14px", border: "0", background: "none", color: "#13261E", textAlign: "left" }}>
                <span style={{ flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#FBE3DA", color: "#A84A38", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  </svg>
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "800", fontSize: "16px", lineHeight: "1.3" }}>
                  {"Apakah data pembeli terlihat?"}
                </span>
                <span style={__v.q2?.ikon}>
                  {"+"}
                </span>
              </button>
              {__v.q2?.buka ? (
                <>
                  <div style={{ padding: "0 16px 16px 76px" }}>
                    <p style={{ margin: "0", color: "#4E6158", fontSize: "15px", lineHeight: "1.5" }}>
                      {"Tidak. Data pembeli tetap rahasia."}
                    </p>
                    <DcLink href="RincianKomisi.dc.html" style={{ marginTop: "10px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", color: "#0B6E49", fontWeight: "800", textDecoration: "none" }}>
                      {"Lihat Rincian Komisi "}
                      <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none", color: "#0B6E49" }}>
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </DcLink>
                  </div>
                </>
              ) : null}
            </div>
            <DcLink href="ChatBantuan.dc.html" style={{ marginTop: "12px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "56px", borderRadius: "28px", background: "#13261E", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "16px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
              {"Tanya tim Mashraf"}
            </DcLink>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
