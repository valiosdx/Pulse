// Hand-written screen (owner decision F, November 2026): login without a
// password. The user enters the 6-digit code from the email. It has no
// design artboard; it uses the look of Masuk. tools/dc2react.py does not
// overwrite this file.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './KodeMasuk.css';

const PANJANG = 6;
const JEDA_KIRIM = 60;

export default class KodeMasuk extends DCLogic {
  state = { kode: '', tunggu: JEDA_KIRIM };
  componentDidMount() { this.iv = setInterval(() => this.setState(s => ({ tunggu: Math.max(0, s.tunggu - 1) })), 1000); }
  componentWillUnmount() { clearInterval(this.iv); }
  renderVals() {
    const query = window.location.search || '?' + (window.location.hash.split('?')[1] || '');
    const ke = new URLSearchParams(query).get('ke') === 'daftar' ? 'daftar' : 'masuk';
    const siap = this.state.kode.length === PANJANG;
    return {
      kembali: ke === 'daftar' ? 'Daftar.dc.html' : 'Masuk.dc.html',
      lanjut: ke === 'daftar' ? 'Main.dc.html' : 'SelamatDatang.dc.html',
      tombol: ke === 'daftar' ? 'Daftar' : 'Masuk',
      siap, belum: !siap,
      ketik: e => this.setState({ kode: e.target.value.replace(/\D/g, '').slice(0, PANJANG) }),
      tunggu: this.state.tunggu > 0, bisaKirim: this.state.tunggu === 0,
      sisa: 'Kirim ulang kode dalam ' + this.state.tunggu + ' detik',
      kirim: () => this.setState({ tunggu: JEDA_KIRIM }),
    };
  }

  render() {
    const __v = this.renderVals() || {};
    const tombol = { display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "56px", borderRadius: "28px", border: "0", textDecoration: "none", fontWeight: "800", fontSize: "17px" };
    return (
      <Screen name="KodeMasuk" title="Kode masuk" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          <div style={{ position: "relative", borderRadius: "0 0 32px 32px", overflow: "hidden" }}>
            <svg role="img" aria-label="Pohon kurma di depan bulan" viewBox="0 0 390 250" width="390" height="250" style={{ display: "block" }}>
              <rect width="390" height="250" fill="#0A2A1E" />
              <circle cx="54" cy="40" r="1.6" fill="#F2E6C6" opacity=".75" />
              <circle cx="112" cy="78" r="1.2" fill="#F2E6C6" opacity=".75" />
              <circle cx="300" cy="46" r="1.6" fill="#F2E6C6" opacity=".75" />
              <circle cx="338" cy="96" r="1.2" fill="#F2E6C6" opacity=".75" />
              <circle cx="236" cy="24" r="1.2" fill="#F2E6C6" opacity=".75" />
              <circle cx="195" cy="139" r="62" fill="#F2E9D2" />
              <rect y="204" width="390" height="46" fill="#0F4A35" />
              <g transform="translate(141.0 85.2) scale(0.9)">
                <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#6B4F2A" />
                <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#4FA877" />
                <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#4FA877" />
                <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#6FBF8E" />
                <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#6FBF8E" />
                <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#8CCB9B" />
                <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#8CCB9B" />
                <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#A4D3AB" />
                <circle cx="53" cy="65" r="2.6" fill="#E3C17A" />
                <circle cx="50" cy="70" r="2.6" fill="#E3C17A" />
                <circle cx="55" cy="71" r="2.6" fill="#E3C17A" />
                <circle cx="67" cy="65" r="2.6" fill="#E3C17A" />
                <circle cx="70" cy="70" r="2.6" fill="#E3C17A" />
                <circle cx="65" cy="71" r="2.6" fill="#E3C17A" />
              </g>
            </svg>
            <DcLink href={__v.kembali} style={{ position: "absolute", left: "12px", top: "6px", display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#F4EEDC", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "28px 24px 32px" }}>
            <h1 style={{ margin: "0px 0 0", fontSize: "30px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Masukkan kode"}
            </h1>
            <p style={{ margin: "6px 0 0", color: "#4E6158", fontSize: "17px" }}>
              {"Kode 6 angka sudah dikirim ke email Anda."}
            </p>
            <label style={{ display: "block", marginTop: "24px" }}>
              <span style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "8px" }}>
                {"Kode masuk"}
              </span>
              <input type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={PANJANG} placeholder="000000" value={this.state.kode} onChange={__v.ketik} style={{ width: "100%", boxSizing: "border-box", minHeight: "56px", padding: "0 18px", borderRadius: "16px", border: "1px solid #C9D5CB", background: "#FFFFFF", color: "#13261E", fontSize: "24px", fontWeight: "800", letterSpacing: ".4em", fontVariantNumeric: "tabular-nums" }} />
            </label>
            <div style={{ marginTop: "22px" }}>
              {__v.siap ? (
                <DcLink href={__v.lanjut} style={{ ...tombol, background: "#0B6E49", color: "#FFFFFF" }}>
                  {__v.tombol}
                </DcLink>
              ) : null}
              {__v.belum ? (
                <button type="button" disabled style={{ ...tombol, background: "#D5DED6", color: "#4E6158", cursor: "default" }}>
                  {__v.tombol}
                </button>
              ) : null}
            </div>
            <div style={{ marginTop: "10px", display: "flex", justifyContent: "center" }}>
              {__v.tunggu ? (
                <span style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", color: "#4E6158", fontSize: "15px", fontVariantNumeric: "tabular-nums" }}>
                  {__v.sisa}
                </span>
              ) : null}
              {__v.bisaKirim ? (
                <button type="button" onClick={__v.kirim} style={{ minHeight: "48px", border: "0", background: "none", color: "#0B6E49", fontWeight: "800", fontSize: "15px" }}>
                  {"Kirim ulang kode"}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </Screen>
    );
  }
}
