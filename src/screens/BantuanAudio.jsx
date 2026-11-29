// Generated from the design artboard BantuanAudio.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './BantuanAudio.css';

export default class BantuanAudio extends DCLogic {
  state = { o: 0 };
  renderVals() {
    const q = i => { const b = this.state.o === i; return { buka: b, tukar: () => this.setState({ o: b ? -1 : i }),
      ikon: { flex: 'none', width: 28, height: 28, borderRadius: 14, background: '#E2ECE3', color: '#0B6E49', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 20, transform: b ? 'rotate(45deg)' : 'none', transition: 'transform .2s' } }; };
    return { q0: q(0), q1: q(1), q2: q(2) };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="BantuanAudio" title="Bantuan: Audio dan pemutar" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ position: "relative" }}>
            <div role="img" aria-label="Audio dan pemutar" style={{ position: "relative", height: "220px", background: "#E2ECE3", overflow: "hidden" }}>
              <svg aria-hidden="true" viewBox="0 0 390 220" width="390" height="220" style={{ position: "absolute", inset: "0", display: "block" }}>
                <circle className="halo" cx="270" cy="118" r="92" fill="#B9D9C0" opacity=".5" />
                <circle cx="270" cy="118" r="64" fill="#B9D9C0" opacity=".7" />
                <circle cx="-20" cy="250" r="120" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="14" />
              </svg>
              <span style={{ position: "absolute", left: "222px", top: "70px", width: "96px", height: "96px", borderRadius: "48px", background: "#FFFFFF", color: "#0B6E49", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 30px rgba(0,0,0,.12)" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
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
              {"Audio dan pemutar"}
            </h1>
          </div>
          <div style={{ padding: "18px 20px 40px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div className="naik" style={{ animationDelay: "0.00s", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)", overflow: "hidden" }}>
              <button onClick={__v.q0?.tukar} aria-expanded={__v.q0?.buka} style={{ display: "flex", alignItems: "center", gap: "14px", width: "100%", minHeight: "76px", padding: "12px 14px", border: "0", background: "none", color: "#13261E", textAlign: "left" }}>
                <span style={{ flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#E2ECE3", color: "#0B6E49", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                  </svg>
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "800", fontSize: "16px", lineHeight: "1.3" }}>
                  {"Binaural beat atau suara alam?"}
                </span>
                <span style={__v.q0?.ikon}>
                  {"+"}
                </span>
              </button>
              {__v.q0?.buka ? (
                <>
                  <div style={{ padding: "0 16px 16px 76px" }}>
                    <p style={{ margin: "0", color: "#4E6158", fontSize: "15px", lineHeight: "1.5" }}>
                      {"Setelah membeli, Anda dapat keduanya. Pilih tiap kali mau mendengarkan. Keduanya pakai earphone."}
                    </p>
                    <DcLink href="SiapDengar.dc.html" style={{ marginTop: "10px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", color: "#0B6E49", fontWeight: "800", textDecoration: "none" }}>
                      {"Coba pilih versi "}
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
                <span style={{ flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#E2ECE3", color: "#0B6E49", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  </svg>
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "800", fontSize: "16px", lineHeight: "1.3" }}>
                  {"Boleh didengar sampai tertidur?"}
                </span>
                <span style={__v.q1?.ikon}>
                  {"+"}
                </span>
              </button>
              {__v.q1?.buka ? (
                <>
                  <div style={{ padding: "0 16px 16px 76px" }}>
                    <p style={{ margin: "0", color: "#4E6158", fontSize: "15px", lineHeight: "1.5" }}>
                      {"Boleh. Malam itu tetap dihitung bila audio diputar sampai akhir."}
                    </p>
                    <DcLink href="ModeTidur.dc.html" style={{ marginTop: "10px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", color: "#0B6E49", fontWeight: "800", textDecoration: "none" }}>
                      {"Lihat Mode tidur "}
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
                <span style={{ flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#E2ECE3", color: "#0B6E49", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" />
                    <circle cx="7" cy="17" r="2" />
                    <path d="M9 17h6" />
                    <circle cx="17" cy="17" r="2" />
                  </svg>
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "800", fontSize: "16px", lineHeight: "1.3" }}>
                  {"Kenapa tidak boleh sambil berkendara?"}
                </span>
                <span style={__v.q2?.ikon}>
                  {"+"}
                </span>
              </button>
              {__v.q2?.buka ? (
                <>
                  <div style={{ padding: "0 16px 16px 76px" }}>
                    <p style={{ margin: "0", color: "#4E6158", fontSize: "15px", lineHeight: "1.5" }}>
                      {"Audio mengajak tubuh rileks dan bisa membuat mengantuk."}
                    </p>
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
