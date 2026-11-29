// Generated from the design artboard BantuanBayar.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './BantuanBayar.css';

export default class BantuanBayar extends DCLogic {
  state = { o: 0 };
  renderVals() {
    const q = i => { const b = this.state.o === i; return { buka: b, tukar: () => this.setState({ o: b ? -1 : i }),
      ikon: { flex: 'none', width: 28, height: 28, borderRadius: 14, background: '#E2ECE3', color: '#0B6E49', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 20, transform: b ? 'rotate(45deg)' : 'none', transition: 'transform .2s' } }; };
    return { q0: q(0), q1: q(1), q2: q(2) };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="BantuanBayar" title="Bantuan: Pembayaran" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ position: "relative" }}>
            <div role="img" aria-label="Pembayaran" style={{ position: "relative", height: "220px", background: "#F7EFD9", overflow: "hidden" }}>
              <svg aria-hidden="true" viewBox="0 0 390 220" width="390" height="220" style={{ position: "absolute", inset: "0", display: "block" }}>
                <circle className="halo" cx="270" cy="118" r="92" fill="#EAD9A8" opacity=".5" />
                <circle cx="270" cy="118" r="64" fill="#EAD9A8" opacity=".7" />
                <circle cx="-20" cy="250" r="120" fill="none" stroke="#FFFFFF" strokeOpacity=".2" strokeWidth="14" />
              </svg>
              <span style={{ position: "absolute", left: "222px", top: "70px", width: "96px", height: "96px", borderRadius: "48px", background: "#FFFFFF", color: "#8A6412", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 30px rgba(0,0,0,.12)" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <path d="M2 10h20" />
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
              {"Pembayaran"}
            </h1>
          </div>
          <div style={{ padding: "18px 20px 40px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div className="naik" style={{ animationDelay: "0.00s", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)", overflow: "hidden" }}>
              <button onClick={__v.q0?.tukar} aria-expanded={__v.q0?.buka} style={{ display: "flex", alignItems: "center", gap: "14px", width: "100%", minHeight: "76px", padding: "12px 14px", border: "0", background: "none", color: "#13261E", textAlign: "left" }}>
                <span style={{ flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#F7EFD9", color: "#8A6412", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3" />
                  </svg>
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "800", fontSize: "16px", lineHeight: "1.3" }}>
                  {"Bisa bayar pakai apa?"}
                </span>
                <span style={__v.q0?.ikon}>
                  {"+"}
                </span>
              </button>
              {__v.q0?.buka ? (
                <>
                  <div style={{ padding: "0 16px 16px 76px" }}>
                    <p style={{ margin: "0", color: "#4E6158", fontSize: "15px", lineHeight: "1.5" }}>
                      {"QRIS, virtual account, e-wallet, atau gerai Alfamart dan Indomaret."}
                    </p>
                    <DcLink href="Bayar.dc.html" style={{ marginTop: "10px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", color: "#0B6E49", fontWeight: "800", textDecoration: "none" }}>
                      {"Lihat cara bayar "}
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
                <span style={{ flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#F7EFD9", color: "#8A6412", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "800", fontSize: "16px", lineHeight: "1.3" }}>
                  {"Sudah bayar, program belum terbuka?"}
                </span>
                <span style={__v.q1?.ikon}>
                  {"+"}
                </span>
              </button>
              {__v.q1?.buka ? (
                <>
                  <div style={{ padding: "0 16px 16px 76px" }}>
                    <p style={{ margin: "0", color: "#4E6158", fontSize: "15px", lineHeight: "1.5" }}>
                      {"Tunggu sebentar, lalu ketuk Cek status pembayaran."}
                    </p>
                    <DcLink href="MenungguBayar.dc.html" style={{ marginTop: "10px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", color: "#0B6E49", fontWeight: "800", textDecoration: "none" }}>
                      {"Cek status "}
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
                <span style={{ flex: "none", width: "48px", height: "48px", borderRadius: "16px", background: "#F7EFD9", color: "#8A6412", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9 9h6v6H9z" />
                  </svg>
                </span>
                <span style={{ flex: "1", minWidth: "0", fontWeight: "800", fontSize: "16px", lineHeight: "1.3" }}>
                  {"Cara hentikan perpanjangan?"}
                </span>
                <span style={__v.q2?.ikon}>
                  {"+"}
                </span>
              </button>
              {__v.q2?.buka ? (
                <>
                  <div style={{ padding: "0 16px 16px 76px" }}>
                    <p style={{ margin: "0", color: "#4E6158", fontSize: "15px", lineHeight: "1.5" }}>
                      {"Akun, lalu Member Saya. Akses tetap sampai masa aktif habis."}
                    </p>
                    <DcLink href="HentikanLangganan.dc.html" style={{ marginTop: "10px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "44px", color: "#0B6E49", fontWeight: "800", textDecoration: "none" }}>
                      {"Hentikan perpanjangan "}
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
