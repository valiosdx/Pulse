// Generated from the design artboard HalamanAudio.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './HalamanAudio.css';

export default class HalamanAudio extends DCLogic {
  state = { main: false, versi: 'binaural' };
  renderVals() {
    const m = this.state.main, versi = this.state.versi;
    const o = id => { const on = versi === id; return { sel: on, pilih: () => this.setState({ versi: id, main: false }),
      g: { display: 'block', width: '100%', boxSizing: 'border-box', textAlign: 'left', padding: on ? '11px 13px 13px' : '12px 14px 14px', borderRadius: 18, border: on ? '2px solid #5E4F93' : '1px solid #D5DED6', background: on ? '#EDEAF6' : '#FFFFFF', color: '#13261E' },
      d: { width: 20, height: 20, borderRadius: 10, boxSizing: 'border-box', flex: 'none', background: '#FFFFFF', border: on ? '6px solid #5E4F93' : '2px solid #8FA89A' } }; };
    const nama = versi === 'binaural' ? 'binaural beat' : 'suara alam';
    return { main: m, diam: !m, aria: m ? 'Jeda cuplikan' : 'Putar cuplikan', ket: m ? '0:12 dari 1:00' : 'Gratis, tanpa daftar',
      b: o('binaural'), v: o('alam'),
      tukar: () => this.setState({ main: !m }) };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="HalamanAudio" title="Halaman Audio: Pede di Depan Kamera" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 104px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ position: "relative", height: "300px", background: "#7C6BB0", overflow: "hidden" }}>
            <svg aria-hidden="true" viewBox="0 0 390 300" width="390" height="300" style={{ position: "absolute", inset: "0", display: "block" }}>
              <circle cx="0" cy="300" r="90" fill="none" stroke="#FFFFFF" strokeOpacity=".16" strokeWidth="16" />
              <circle cx="0" cy="300" r="160" fill="none" stroke="#FFFFFF" strokeOpacity=".12" strokeWidth="16" />
              <circle cx="0" cy="300" r="230" fill="none" stroke="#FFFFFF" strokeOpacity=".09" strokeWidth="16" />
              <rect x="250" y="112" width="70" height="124" rx="12" fill="#2B2250" />
              <rect x="258" y="124" width="54" height="94" rx="4" fill="#A99FCB" opacity=".45" />
              <circle cx="285" cy="226" r="4" fill="#E9E5F4" />
              <path d="M285 236 L262 280 M285 236 V280 M285 236 L308 280" stroke="#2B2250" strokeWidth="5" strokeLinecap="round" />
              <circle cx="285" cy="104" r="62" fill="none" stroke="#F6DDE4" strokeWidth="7" opacity=".6" />
            </svg>
            <DcLink href="Kategori.dc.html" style={{ position: "absolute", left: "12px", top: "6px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#FFFFFF", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "22px 20px 36px" }}>
            <h1 style={{ margin: "0px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Pede di Depan Kamera"}
            </h1>
            <p style={{ margin: "6px 0 0", color: "#4E6158", fontSize: "17px" }}>
              {"Tenang saat kamera menyala."}
            </p>
            <h2 style={{ margin: "22px 0 10px", fontSize: "16px", fontWeight: "800" }}>
              {"Anda dapat dua versi"}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px" }}>
              <div style={{ padding: "12px 14px 14px", borderRadius: "18px", border: "1px solid #D5DED6", background: "#FFFFFF" }}>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#5E4F93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
                  </svg>
                </span>
                <span style={{ display: "block", marginTop: "10px", fontWeight: "800", fontSize: "16px", lineHeight: "1.25" }}>
                  {"Binaural beat"}
                </span>
                <span style={{ display: "block", marginTop: "2px", fontSize: "14px", color: "#4E6158" }}>
                  {"Latar nada binaural"}
                </span>
              </div>
              <div style={{ padding: "12px 14px 14px", borderRadius: "18px", border: "1px solid #D5DED6", background: "#FFFFFF" }}>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#5E4F93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                  </svg>
                </span>
                <span style={{ display: "block", marginTop: "10px", fontWeight: "800", fontSize: "16px", lineHeight: "1.25" }}>
                  {"Suara alam"}
                </span>
                <span style={{ display: "block", marginTop: "2px", fontSize: "14px", color: "#4E6158" }}>
                  {"Latar suara alam"}
                </span>
              </div>
            </div>
            <p style={{ margin: "10px 0 0", display: "flex", alignItems: "center", gap: "8px", color: "#4E6158", fontSize: "14px", fontWeight: "600" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#5E4F93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
              </svg>
              {"Keduanya pakai earphone. Dipilih tiap kali mau mendengarkan."}
            </p>
            <button onClick={__v.tukar} aria-label={__v.aria} style={{ marginTop: "12px", display: "flex", alignItems: "center", gap: "14px", width: "100%", padding: "12px 16px 12px 12px", borderRadius: "30px", border: "0", background: "#EDEAF6", color: "#2B2250", textAlign: "left" }}>
              <span style={{ flex: "none", width: "48px", height: "48px", borderRadius: "24px", background: "#5E4F93", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {__v.diam ? (
                  <>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" style={{ display: "block" }}>
                      <path d="M6 4.6v14.8a1 1 0 0 0 1.52.85l12.2-7.4a1 1 0 0 0 0-1.7L7.52 3.75A1 1 0 0 0 6 4.6z" fill="currentColor" />
                    </svg>
                  </>
                ) : null}
                {__v.main ? (
                  <>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" style={{ display: "block" }}>
                      <path d="M7 4h2.5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM14.5 4H17a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-2.5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" fill="currentColor" />
                    </svg>
                  </>
                ) : null}
              </span>
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "800", fontSize: "16px" }}>
                  {"Cuplikan 1 menit"}
                </span>
                <span style={{ display: "block", fontSize: "14px", color: "#5E4F93" }}>
                  {__v.ket}
                </span>
              </span>
            </button>
            <div style={{ marginTop: "20px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px", textAlign: "center" }}>
              <div style={{ padding: "12px 4px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #D5DED6" }}>
                <div style={{ fontSize: "22px", fontWeight: "800", lineHeight: "1.1" }}>
                  {"7"}
                </div>
                <div style={{ color: "#4E6158", fontSize: "13px" }}>
                  {"malam"}
                </div>
              </div>
              <div style={{ padding: "12px 4px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #D5DED6" }}>
                <div style={{ fontSize: "22px", fontWeight: "800", lineHeight: "1.1" }}>
                  {"20"}
                </div>
                <div style={{ color: "#4E6158", fontSize: "13px" }}>
                  {"menit"}
                </div>
              </div>
              <div style={{ padding: "12px 4px", borderRadius: "18px", background: "#FFFFFF", border: "1px solid #D5DED6" }}>
                <div style={{ fontSize: "22px", fontWeight: "800", lineHeight: "1.1" }}>
                  {"1"}
                </div>
                <div style={{ color: "#4E6158", fontSize: "13px" }}>
                  {"aksi kecil"}
                </div>
              </div>
            </div>
            <div style={{ marginTop: "26px", display: "grid", gridTemplateColumns: "minmax(0, 1fr) 28px minmax(0, 1fr)", alignItems: "center", gap: "6px" }}>
              <div style={{ padding: "14px", borderRadius: "18px", background: "#ECE6DA" }}>
                <div style={{ fontSize: "13px", fontWeight: "800", color: "#6B5A33" }}>
                  {"Dulu"}
                </div>
                <div style={{ fontWeight: "700", lineHeight: "1.3" }}>
                  {"Minder di depan kamera"}
                </div>
              </div>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#0B6E49" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", margin: "0 auto" }}>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              <div style={{ padding: "14px", borderRadius: "18px", background: "#E2ECE3" }}>
                <div style={{ fontSize: "13px", fontWeight: "800", color: "#0B5A3C" }}>
                  {"Jadi"}
                </div>
                <div style={{ fontWeight: "700", lineHeight: "1.3" }}>
                  {"Tenang saat kamera menyala"}
                </div>
              </div>
            </div>
            <p style={{ margin: "24px 0 0", color: "#4E6158", fontSize: "13px" }}>
              {"Jangan didengar saat berkendara."}
            </p>
          </div>
          {" "}
        </div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 22px", background: "#F2F5F0", borderTop: "1px solid #D5DED6", display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{ flex: "1", minWidth: "0" }}>
            <div style={{ fontWeight: "800", fontSize: "18px" }}>
              {"Rp99.000"}
            </div>
            <div style={{ color: "#4E6158", fontSize: "14px" }}>
              {"sekali bayar, dua versi"}
            </div>
          </div>
          <DcLink href="RingkasanPesanan.dc.html" style={{ flex: "none", minHeight: "56px", padding: "0 26px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", display: "flex", alignItems: "center", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
            {"Beli audio"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
