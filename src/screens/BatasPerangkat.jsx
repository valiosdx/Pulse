// Generated from the design artboard BatasPerangkat.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './BatasPerangkat.css';

export default class BatasPerangkat extends DCLogic {
  state = { out: -1 };
  renderVals() {
    const L = [['Samsung A54', 'Dipakai hari ini'], ['iPhone 11', 'Terakhir 3 hari lalu'], ['Chrome di laptop', 'Terakhir 2 minggu lalu']];
    const o = this.state.out;
    return {
      hp: L.map(([n, s], i) => { const d = o === i; return { n, s: d ? 'Sudah dikeluarkan' : s, sudah: d, label: d ? 'Keluar' : 'Keluarkan', keluar: () => this.setState({ out: i }),
        g: { flex: 'none', minHeight: 44, padding: '0 14px', borderRadius: 22, border: d ? 0 : '1.5px solid #E2C4BC', background: d ? '#ECE6DA' : 'transparent', color: d ? '#5B4A2C' : '#A84A38', fontWeight: 800, fontSize: 14 } }; }),
      gMasuk: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 56, borderRadius: 28, background: o >= 0 ? '#0B6E49' : '#C9D5CB', color: '#FFFFFF', textDecoration: 'none', fontWeight: 800, fontSize: 17, pointerEvents: o >= 0 ? 'auto' : 'none' }
    };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="BatasPerangkat" title="Batas perangkat" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 110px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="Masuk.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 36px" }}>
            <svg role="img" aria-label="Tiga HP sudah terhubung, satu HP baru menunggu" viewBox="0 0 350 150" width="100%" style={{ display: "block", borderRadius: "26px" }}>
              <rect width="350" height="150" fill="#E6F0E2" />
              <rect y="130" width="350" height="20" fill="#C4DCC3" />
              <g transform="translate(30 26)">
                <rect width="56" height="100" rx="10" fill="#13261E" />
                <rect x="5" y="9" width="46" height="78" rx="4" fill="#4FA877" />
                <circle cx="28" cy="93" r="2.5" fill="#4FA877" />
              </g>
              <g transform="translate(98 26)">
                <rect width="56" height="100" rx="10" fill="#13261E" />
                <rect x="5" y="9" width="46" height="78" rx="4" fill="#4FA877" />
                <circle cx="28" cy="93" r="2.5" fill="#4FA877" />
              </g>
              <g transform="translate(166 26)">
                <rect width="56" height="100" rx="10" fill="#13261E" />
                <rect x="5" y="9" width="46" height="78" rx="4" fill="#4FA877" />
                <circle cx="28" cy="93" r="2.5" fill="#4FA877" />
              </g>
              <g transform="translate(252 26)">
                <rect width="56" height="100" rx="10" fill="none" stroke="#B8862B" strokeWidth="3" strokeDasharray="6 5" />
                <path d="M28 38 V62 M16 50 H40" stroke="#B8862B" strokeWidth="3" strokeLinecap="round" />
              </g>
            </svg>
            <h1 style={{ margin: "22px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Sudah dipakai di 3 HP"}
            </h1>
            <p style={{ margin: "8px 0 0", color: "#4E6158", fontSize: "16px" }}>
              {"Keluarkan satu HP, lalu masuk di HP ini."}
            </p>
            <ul style={{ listStyle: "none", margin: "14px 0 0", padding: "0" }}>
              {(__v.hp || []).map((h, $index) => (
                <React.Fragment key={$index}>
                  <li style={{ display: "flex", alignItems: "center", gap: "14px", minHeight: "72px", borderBottom: "1px solid #D5DED6" }}>
                    <span aria-hidden="true" style={{ flex: "none", width: "44px", height: "44px", borderRadius: "14px", background: "#E2ECE3", color: "#0B6E49", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                        <rect x="5" y="2" width="14" height="20" rx="2" />
                        <path d="M12 18h.01" />
                      </svg>
                    </span>
                    <span style={{ flex: "1", minWidth: "0" }}>
                      <span style={{ display: "block", fontWeight: "700" }}>
                        {h?.n}
                      </span>
                      <span style={{ display: "block", color: "#4E6158", fontSize: "14px" }}>
                        {h?.s}
                      </span>
                    </span>
                    <button onClick={h?.keluar} disabled={h?.sudah} style={h?.g}>
                      {h?.label}
                    </button>
                  </li>
                </React.Fragment>
              ))}
            </ul>
          </div>
          {" "}
        </div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 26px", background: "#F2F5F0", borderTop: "1px solid #D5DED6" }}>
          <DcLink href="Main.dc.html" style={__v.gMasuk}>
            {"Masuk di HP ini"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
