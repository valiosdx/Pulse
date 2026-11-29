// Generated from the design artboard Pemberitahuan.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Pemberitahuan.css';

export default class Pemberitahuan extends DCLogic {
  state = { on: [true, true, true, false, false, true] };
  renderVals() {
    const L = [['Audio malam', 'Setiap hari pukul 21.00'], ['Aksi siang', 'Setiap hari pukul 12.30'], ['Cek Akhir dan hasil', 'Sehari setelah 7 malam tuntas'],
      ['Audio dan program baru', 'Paling sering sebulan sekali'], ['Kabar Mitra', 'Komisi masuk dan pencairan'], ['Email ringkasan', 'Setiap Jumat pagi']];
    return { opsi: L.map(([t, s], i) => { const on = this.state.on[i]; return { t, s, on,
      tukar: () => this.setState(st => { const a = st.on.slice(); a[i] = !a[i]; return { on: a }; }),
      track: { flex: 'none', width: 56, height: 32, borderRadius: 16, border: 0, padding: 3, background: on ? '#0B6E49' : '#C9D5CB', display: 'flex', justifyContent: on ? 'flex-end' : 'flex-start', boxSizing: 'border-box' },
      knob: { display: 'block', width: 26, height: 26, borderRadius: 13, background: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,.2)' } }; }) };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Pemberitahuan" title="Pemberitahuan" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="Akun.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Akun"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 36px" }}>
            <h1 style={{ margin: "0px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Pemberitahuan"}
            </h1>
            <p style={{ margin: "6px 0 0", color: "#4E6158", fontSize: "16px" }}>
              {"Pilih pengingat yang Anda mau."}
            </p>
            <div style={{ marginTop: "18px" }}>
              <svg aria-hidden="true" viewBox="0 0 350 120" width="100%" style={{ display: "block", borderRadius: "26px" }}>
                <rect width="350" height="120" fill="#22406E" />
                <circle cx="36" cy="26" r="1.6" fill="#F2E6C6" opacity=".75" />
                <circle cx="110" cy="50" r="1.2" fill="#F2E6C6" opacity=".75" />
                <circle cx="300" cy="30" r="1.6" fill="#F2E6C6" opacity=".75" />
                <circle cx="250" cy="52" r="20" fill="#F2E6C6" />
                <circle cx="259" cy="46" r="17" fill="#22406E" />
                <rect y="96" width="350" height="24" fill="#1F5E45" />
                <g transform="translate(150 30)">
                  <path d="M6 24a19 19 0 0 1 38 0c0 20 8 26 8 26H-2s8-6 8-26" fill="#F6D98A" />
                  <path d="M19 58a7 7 0 0 0 12 0" fill="none" stroke="#F6D98A" strokeWidth="4" strokeLinecap="round" />
                </g>
              </svg>
            </div>
            <ul style={{ listStyle: "none", margin: "20px 0 0", padding: "0" }}>
              {(__v.opsi || []).map((o, $index) => (
                <React.Fragment key={$index}>
                  <li style={{ display: "flex", alignItems: "center", gap: "14px", minHeight: "72px", borderBottom: "1px solid #D5DED6" }}>
                    <span style={{ flex: "1", minWidth: "0" }}>
                      <span style={{ display: "block", fontWeight: "700" }}>
                        {o?.t}
                      </span>
                      <span style={{ display: "block", color: "#4E6158", fontSize: "14px" }}>
                        {o?.s}
                      </span>
                    </span>
                    <button role="switch" aria-checked={o?.on} aria-label={o?.t} onClick={o?.tukar} style={o?.track}>
                      <span style={o?.knob} />
                    </button>
                  </li>
                </React.Fragment>
              ))}
            </ul>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
