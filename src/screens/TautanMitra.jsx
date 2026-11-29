// Generated from the design artboard TautanMitra.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './TautanMitra.css';

export default class TautanMitra extends DCLogic {
  state = { c: -1 };
  componentWillUnmount() { clearTimeout(this.t); }
  renderVals() {
    const L = [['Futuhat Rezeki Premium', 'Rp244.506', '#8C6A1E'], ['Introvert Content Creator', 'Rp121.006', '#8E5068'], ['Introvert Public Speaker', 'Rp121.006', '#5F5196'],
      ['Member Reguler, bulanan', 'Rp22.206', '#0A2A1E'], ['Satu audio', 'Rp46.906', '#7C6BB0']];
    return { produk: L.map(([n, k, c], i) => { const on = this.state.c === i; return { n, k, label: on ? 'Tersalin' : 'Salin',
      salin: () => { this.setState({ c: i }); clearTimeout(this.t); this.t = setTimeout(() => this.setState({ c: -1 }), 2000); },
      th: { flex: 'none', width: 48, height: 48, borderRadius: 12, background: c },
      g: { flex: 'none', minHeight: 44, padding: '0 16px', borderRadius: 22, border: on ? 0 : '1.5px solid #0B6E49', background: on ? '#0B6E49' : 'transparent', color: on ? '#FFFFFF' : '#0B6E49', fontWeight: 800, fontSize: 14 } }; }) };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="TautanMitra" title="Tautan Mitra" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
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
              {"Tautan saya"}
            </h1>
            <div style={{ marginTop: "18px", display: "flex", gap: "16px", alignItems: "center", padding: "16px", borderRadius: "24px", background: "#FFFFFF", border: "1px solid #D5DED6" }}>
              <div style={{ flex: "none", width: "118px", height: "118px", borderRadius: "14px", overflow: "hidden", border: "1px solid #E2E8E2" }}>
                <svg role="img" aria-label="Kode QRIS contoh" viewBox="0 0 118 118" width="118" height="118" style={{ display: "block" }}>
                  <rect width="118" height="118" fill="#FFFFFF" />
                  <g fill="#13261E">
                    <rect x="37.8" y="0.0" width="4.9" height="4.9" />
                    <rect x="51.9" y="0.0" width="4.9" height="4.9" />
                    <rect x="66.1" y="0.0" width="4.9" height="4.9" />
                    <rect x="42.5" y="4.7" width="4.9" height="4.9" />
                    <rect x="47.2" y="4.7" width="4.9" height="4.9" />
                    <rect x="51.9" y="4.7" width="4.9" height="4.9" />
                    <rect x="66.1" y="4.7" width="4.9" height="4.9" />
                    <rect x="47.2" y="9.4" width="4.9" height="4.9" />
                    <rect x="51.9" y="9.4" width="4.9" height="4.9" />
                    <rect x="61.4" y="9.4" width="4.9" height="4.9" />
                    <rect x="66.1" y="9.4" width="4.9" height="4.9" />
                    <rect x="70.8" y="9.4" width="4.9" height="4.9" />
                    <rect x="75.5" y="9.4" width="4.9" height="4.9" />
                    <rect x="37.8" y="14.2" width="4.9" height="4.9" />
                    <rect x="42.5" y="14.2" width="4.9" height="4.9" />
                    <rect x="70.8" y="14.2" width="4.9" height="4.9" />
                    <rect x="75.5" y="14.2" width="4.9" height="4.9" />
                    <rect x="56.6" y="18.9" width="4.9" height="4.9" />
                    <rect x="61.4" y="18.9" width="4.9" height="4.9" />
                    <rect x="66.1" y="18.9" width="4.9" height="4.9" />
                    <rect x="70.8" y="18.9" width="4.9" height="4.9" />
                    <rect x="37.8" y="23.6" width="4.9" height="4.9" />
                    <rect x="47.2" y="23.6" width="4.9" height="4.9" />
                    <rect x="61.4" y="23.6" width="4.9" height="4.9" />
                    <rect x="66.1" y="23.6" width="4.9" height="4.9" />
                    <rect x="75.5" y="23.6" width="4.9" height="4.9" />
                    <rect x="42.5" y="28.3" width="4.9" height="4.9" />
                    <rect x="47.2" y="28.3" width="4.9" height="4.9" />
                    <rect x="61.4" y="28.3" width="4.9" height="4.9" />
                    <rect x="66.1" y="28.3" width="4.9" height="4.9" />
                    <rect x="70.8" y="28.3" width="4.9" height="4.9" />
                    <rect x="42.5" y="33.0" width="4.9" height="4.9" />
                    <rect x="47.2" y="33.0" width="4.9" height="4.9" />
                    <rect x="51.9" y="33.0" width="4.9" height="4.9" />
                    <rect x="56.6" y="33.0" width="4.9" height="4.9" />
                    <rect x="66.1" y="33.0" width="4.9" height="4.9" />
                    <rect x="75.5" y="33.0" width="4.9" height="4.9" />
                    <rect x="0.0" y="37.8" width="4.9" height="4.9" />
                    <rect x="9.4" y="37.8" width="4.9" height="4.9" />
                    <rect x="18.9" y="37.8" width="4.9" height="4.9" />
                    <rect x="23.6" y="37.8" width="4.9" height="4.9" />
                    <rect x="28.3" y="37.8" width="4.9" height="4.9" />
                    <rect x="33.0" y="37.8" width="4.9" height="4.9" />
                    <rect x="47.2" y="37.8" width="4.9" height="4.9" />
                    <rect x="56.6" y="37.8" width="4.9" height="4.9" />
                    <rect x="61.4" y="37.8" width="4.9" height="4.9" />
                    <rect x="75.5" y="37.8" width="4.9" height="4.9" />
                    <rect x="85.0" y="37.8" width="4.9" height="4.9" />
                    <rect x="89.7" y="37.8" width="4.9" height="4.9" />
                    <rect x="99.1" y="37.8" width="4.9" height="4.9" />
                    <rect x="103.8" y="37.8" width="4.9" height="4.9" />
                    <rect x="108.6" y="37.8" width="4.9" height="4.9" />
                    <rect x="113.3" y="37.8" width="4.9" height="4.9" />
                    <rect x="4.7" y="42.5" width="4.9" height="4.9" />
                    <rect x="14.2" y="42.5" width="4.9" height="4.9" />
                    <rect x="18.9" y="42.5" width="4.9" height="4.9" />
                    <rect x="42.5" y="42.5" width="4.9" height="4.9" />
                    <rect x="47.2" y="42.5" width="4.9" height="4.9" />
                    <rect x="61.4" y="42.5" width="4.9" height="4.9" />
                    <rect x="66.1" y="42.5" width="4.9" height="4.9" />
                    <rect x="80.2" y="42.5" width="4.9" height="4.9" />
                    <rect x="99.1" y="42.5" width="4.9" height="4.9" />
                    <rect x="103.8" y="42.5" width="4.9" height="4.9" />
                    <rect x="108.6" y="42.5" width="4.9" height="4.9" />
                    <rect x="0.0" y="47.2" width="4.9" height="4.9" />
                    <rect x="9.4" y="47.2" width="4.9" height="4.9" />
                    <rect x="23.6" y="47.2" width="4.9" height="4.9" />
                    <rect x="28.3" y="47.2" width="4.9" height="4.9" />
                    <rect x="37.8" y="47.2" width="4.9" height="4.9" />
                    <rect x="42.5" y="47.2" width="4.9" height="4.9" />
                    <rect x="61.4" y="47.2" width="4.9" height="4.9" />
                    <rect x="70.8" y="47.2" width="4.9" height="4.9" />
                    <rect x="75.5" y="47.2" width="4.9" height="4.9" />
                    <rect x="80.2" y="47.2" width="4.9" height="4.9" />
                    <rect x="85.0" y="47.2" width="4.9" height="4.9" />
                    <rect x="89.7" y="47.2" width="4.9" height="4.9" />
                    <rect x="94.4" y="47.2" width="4.9" height="4.9" />
                    <rect x="99.1" y="47.2" width="4.9" height="4.9" />
                    <rect x="108.6" y="47.2" width="4.9" height="4.9" />
                    <rect x="113.3" y="47.2" width="4.9" height="4.9" />
                    <rect x="23.6" y="51.9" width="4.9" height="4.9" />
                    <rect x="28.3" y="51.9" width="4.9" height="4.9" />
                    <rect x="33.0" y="51.9" width="4.9" height="4.9" />
                    <rect x="51.9" y="51.9" width="4.9" height="4.9" />
                    <rect x="70.8" y="51.9" width="4.9" height="4.9" />
                    <rect x="80.2" y="51.9" width="4.9" height="4.9" />
                    <rect x="0.0" y="56.6" width="4.9" height="4.9" />
                    <rect x="18.9" y="56.6" width="4.9" height="4.9" />
                    <rect x="42.5" y="56.6" width="4.9" height="4.9" />
                    <rect x="56.6" y="56.6" width="4.9" height="4.9" />
                    <rect x="80.2" y="56.6" width="4.9" height="4.9" />
                    <rect x="94.4" y="56.6" width="4.9" height="4.9" />
                    <rect x="103.8" y="56.6" width="4.9" height="4.9" />
                    <rect x="113.3" y="56.6" width="4.9" height="4.9" />
                    <rect x="9.4" y="61.4" width="4.9" height="4.9" />
                    <rect x="33.0" y="61.4" width="4.9" height="4.9" />
                    <rect x="37.8" y="61.4" width="4.9" height="4.9" />
                    <rect x="42.5" y="61.4" width="4.9" height="4.9" />
                    <rect x="51.9" y="61.4" width="4.9" height="4.9" />
                    <rect x="56.6" y="61.4" width="4.9" height="4.9" />
                    <rect x="70.8" y="61.4" width="4.9" height="4.9" />
                    <rect x="80.2" y="61.4" width="4.9" height="4.9" />
                    <rect x="89.7" y="61.4" width="4.9" height="4.9" />
                    <rect x="94.4" y="61.4" width="4.9" height="4.9" />
                    <rect x="113.3" y="61.4" width="4.9" height="4.9" />
                    <rect x="4.7" y="66.1" width="4.9" height="4.9" />
                    <rect x="9.4" y="66.1" width="4.9" height="4.9" />
                    <rect x="37.8" y="66.1" width="4.9" height="4.9" />
                    <rect x="42.5" y="66.1" width="4.9" height="4.9" />
                    <rect x="47.2" y="66.1" width="4.9" height="4.9" />
                    <rect x="51.9" y="66.1" width="4.9" height="4.9" />
                    <rect x="56.6" y="66.1" width="4.9" height="4.9" />
                    <rect x="61.4" y="66.1" width="4.9" height="4.9" />
                    <rect x="75.5" y="66.1" width="4.9" height="4.9" />
                    <rect x="89.7" y="66.1" width="4.9" height="4.9" />
                    <rect x="94.4" y="66.1" width="4.9" height="4.9" />
                    <rect x="99.1" y="66.1" width="4.9" height="4.9" />
                    <rect x="108.6" y="66.1" width="4.9" height="4.9" />
                    <rect x="4.7" y="70.8" width="4.9" height="4.9" />
                    <rect x="14.2" y="70.8" width="4.9" height="4.9" />
                    <rect x="18.9" y="70.8" width="4.9" height="4.9" />
                    <rect x="23.6" y="70.8" width="4.9" height="4.9" />
                    <rect x="28.3" y="70.8" width="4.9" height="4.9" />
                    <rect x="37.8" y="70.8" width="4.9" height="4.9" />
                    <rect x="42.5" y="70.8" width="4.9" height="4.9" />
                    <rect x="47.2" y="70.8" width="4.9" height="4.9" />
                    <rect x="56.6" y="70.8" width="4.9" height="4.9" />
                    <rect x="85.0" y="70.8" width="4.9" height="4.9" />
                    <rect x="89.7" y="70.8" width="4.9" height="4.9" />
                    <rect x="94.4" y="70.8" width="4.9" height="4.9" />
                    <rect x="99.1" y="70.8" width="4.9" height="4.9" />
                    <rect x="103.8" y="70.8" width="4.9" height="4.9" />
                    <rect x="113.3" y="70.8" width="4.9" height="4.9" />
                    <rect x="0.0" y="75.5" width="4.9" height="4.9" />
                    <rect x="4.7" y="75.5" width="4.9" height="4.9" />
                    <rect x="28.3" y="75.5" width="4.9" height="4.9" />
                    <rect x="42.5" y="75.5" width="4.9" height="4.9" />
                    <rect x="56.6" y="75.5" width="4.9" height="4.9" />
                    <rect x="61.4" y="75.5" width="4.9" height="4.9" />
                    <rect x="75.5" y="75.5" width="4.9" height="4.9" />
                    <rect x="99.1" y="75.5" width="4.9" height="4.9" />
                    <rect x="108.6" y="75.5" width="4.9" height="4.9" />
                    <rect x="51.9" y="80.2" width="4.9" height="4.9" />
                    <rect x="80.2" y="80.2" width="4.9" height="4.9" />
                    <rect x="94.4" y="80.2" width="4.9" height="4.9" />
                    <rect x="99.1" y="80.2" width="4.9" height="4.9" />
                    <rect x="103.8" y="80.2" width="4.9" height="4.9" />
                    <rect x="42.5" y="85.0" width="4.9" height="4.9" />
                    <rect x="51.9" y="85.0" width="4.9" height="4.9" />
                    <rect x="61.4" y="85.0" width="4.9" height="4.9" />
                    <rect x="66.1" y="85.0" width="4.9" height="4.9" />
                    <rect x="75.5" y="85.0" width="4.9" height="4.9" />
                    <rect x="80.2" y="85.0" width="4.9" height="4.9" />
                    <rect x="37.8" y="89.7" width="4.9" height="4.9" />
                    <rect x="42.5" y="89.7" width="4.9" height="4.9" />
                    <rect x="51.9" y="89.7" width="4.9" height="4.9" />
                    <rect x="80.2" y="89.7" width="4.9" height="4.9" />
                    <rect x="85.0" y="89.7" width="4.9" height="4.9" />
                    <rect x="99.1" y="89.7" width="4.9" height="4.9" />
                    <rect x="42.5" y="94.4" width="4.9" height="4.9" />
                    <rect x="61.4" y="94.4" width="4.9" height="4.9" />
                    <rect x="75.5" y="94.4" width="4.9" height="4.9" />
                    <rect x="99.1" y="94.4" width="4.9" height="4.9" />
                    <rect x="108.6" y="94.4" width="4.9" height="4.9" />
                    <rect x="42.5" y="99.1" width="4.9" height="4.9" />
                    <rect x="47.2" y="99.1" width="4.9" height="4.9" />
                    <rect x="51.9" y="99.1" width="4.9" height="4.9" />
                    <rect x="56.6" y="99.1" width="4.9" height="4.9" />
                    <rect x="70.8" y="99.1" width="4.9" height="4.9" />
                    <rect x="75.5" y="99.1" width="4.9" height="4.9" />
                    <rect x="80.2" y="99.1" width="4.9" height="4.9" />
                    <rect x="94.4" y="99.1" width="4.9" height="4.9" />
                    <rect x="103.8" y="99.1" width="4.9" height="4.9" />
                    <rect x="108.6" y="99.1" width="4.9" height="4.9" />
                    <rect x="113.3" y="99.1" width="4.9" height="4.9" />
                    <rect x="42.5" y="103.8" width="4.9" height="4.9" />
                    <rect x="47.2" y="103.8" width="4.9" height="4.9" />
                    <rect x="56.6" y="103.8" width="4.9" height="4.9" />
                    <rect x="66.1" y="103.8" width="4.9" height="4.9" />
                    <rect x="75.5" y="103.8" width="4.9" height="4.9" />
                    <rect x="80.2" y="103.8" width="4.9" height="4.9" />
                    <rect x="89.7" y="103.8" width="4.9" height="4.9" />
                    <rect x="94.4" y="103.8" width="4.9" height="4.9" />
                    <rect x="99.1" y="103.8" width="4.9" height="4.9" />
                    <rect x="108.6" y="103.8" width="4.9" height="4.9" />
                    <rect x="113.3" y="103.8" width="4.9" height="4.9" />
                    <rect x="66.1" y="108.6" width="4.9" height="4.9" />
                    <rect x="85.0" y="108.6" width="4.9" height="4.9" />
                    <rect x="89.7" y="108.6" width="4.9" height="4.9" />
                    <rect x="99.1" y="108.6" width="4.9" height="4.9" />
                    <rect x="113.3" y="108.6" width="4.9" height="4.9" />
                    <rect x="37.8" y="113.3" width="4.9" height="4.9" />
                    <rect x="47.2" y="113.3" width="4.9" height="4.9" />
                    <rect x="51.9" y="113.3" width="4.9" height="4.9" />
                    <rect x="61.4" y="113.3" width="4.9" height="4.9" />
                    <rect x="70.8" y="113.3" width="4.9" height="4.9" />
                    <rect x="75.5" y="113.3" width="4.9" height="4.9" />
                    <rect x="85.0" y="113.3" width="4.9" height="4.9" />
                    <rect x="89.7" y="113.3" width="4.9" height="4.9" />
                    <rect x="108.6" y="113.3" width="4.9" height="4.9" />
                  </g>
                  <rect x="0.0" y="0.0" width="33.0" height="33.0" fill="#13261E" />
                  <rect x="4.7" y="4.7" width="23.6" height="23.6" fill="#FFFFFF" />
                  <rect x="9.4" y="9.4" width="14.2" height="14.2" fill="#13261E" />
                  <rect x="85.0" y="0.0" width="33.0" height="33.0" fill="#13261E" />
                  <rect x="89.7" y="4.7" width="23.6" height="23.6" fill="#FFFFFF" />
                  <rect x="94.4" y="9.4" width="14.2" height="14.2" fill="#13261E" />
                  <rect x="0.0" y="85.0" width="33.0" height="33.0" fill="#13261E" />
                  <rect x="4.7" y="89.7" width="23.6" height="23.6" fill="#FFFFFF" />
                  <rect x="9.4" y="94.4" width="14.2" height="14.2" fill="#13261E" />
                  <rect x="39.0" y="39.0" width="40.0" height="40.0" rx="6" fill="#FFFFFF" />
                  <g transform="translate(43.4 42.0) scale(.26)">
                    <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#0B6E49" />
                    <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#0B6E49" />
                  </g>
                </svg>
              </div>
              <div style={{ flex: "1", minWidth: "0" }}>
                <div style={{ color: "#4E6158", fontSize: "14px" }}>
                  {"Kode mitra"}
                </div>
                <div style={{ fontSize: "26px", fontWeight: "800", letterSpacing: ".06em" }}>
                  {"FARIS"}
                </div>
                <div style={{ color: "#4E6158", fontSize: "13px", marginTop: "2px" }}>
                  {"Untuk dibagikan langsung."}
                </div>
              </div>
            </div>
            <h2 style={{ margin: "28px 0 2px", fontSize: "18px", fontWeight: "800" }}>
              {"Salin tautan"}
            </h2>
            <ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
              {(__v.produk || []).map((o, $index) => (
                <React.Fragment key={$index}>
                  <li style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "76px", borderBottom: "1px solid #D5DED6" }}>
                    <span style={o?.th} />
                    <span style={{ flex: "1", minWidth: "0" }}>
                      <span style={{ display: "block", fontWeight: "700", lineHeight: "1.3" }}>
                        {o?.n}
                      </span>
                      <span style={{ display: "block", color: "#0B6E49", fontSize: "14px", fontWeight: "800" }}>
                        {"komisi "}{o?.k}
                      </span>
                    </span>
                    <button onClick={o?.salin} style={o?.g}>
                      {o?.label}
                    </button>
                  </li>
                </React.Fragment>
              ))}
            </ul>
            <p style={{ margin: "26px 0 0", color: "#4E6158", fontSize: "13px", textAlign: "center" }}>
              {"Tanpa janji penghasilan; hasil ikhtiar di tangan Allah."}
            </p>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
