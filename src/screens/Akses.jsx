// Generated from the design artboard Akses.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Akses.css';

export default class Akses extends DCLogic {
  state = { pilih: 'p' };
  renderVals() {
    const s = this.state;
    const box = on => ({ display: 'block', width: '100%', textAlign: 'left', padding: '18px', borderRadius: 20, border: on ? '2px solid #0B6E49' : '1px solid #D5DED6', background: on ? '#FFFFFF' : 'transparent', color: '#13261E', boxSizing: 'border-box' });
    const dot = on => ({ width: 22, height: 22, borderRadius: 11, border: on ? '7px solid #0B6E49' : '2px solid #8FA89A', boxSizing: 'border-box', flex: 'none', background: '#FFFFFF' });
    const o = id => ({ sel: s.pilih === id, g: box(s.pilih === id), d: dot(s.pilih === id), pilih: () => this.setState({ pilih: id }) });
    const P = { p: 'Rp249.000', m: 'Rp49.000', u: 'Rp99.000' };
    return { p: o('p'), m: o('m'), u: o('u'), tombol: 'Lanjut bayar ' + P[s.pilih] };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Akses" title="Pilih akses" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 110px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="Program.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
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
              {"Pilih cara membuka"}
            </h1>
            <div role="radiogroup" aria-label="Cara membuka" style={{ marginTop: "22px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <button role="radio" aria-checked={__v.p?.sel} onClick={__v.p?.pilih} style={__v.p?.g}>
                <span style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={__v.p?.d} />
                  <span style={{ flex: "1" }}>
                    <span style={{ display: "block", fontWeight: "800", fontSize: "18px" }}>
                      {"Program ini"}
                    </span>
                    <span style={{ display: "block", marginTop: "2px", color: "#4E6158", fontSize: "15px" }}>
                      {"Sekali bayar, milik selamanya"}
                    </span>
                  </span>
                  <span style={{ flex: "none", fontWeight: "800" }}>
                    {"Rp249.000"}
                  </span>
                </span>
              </button>
              <button role="radio" aria-checked={__v.m?.sel} onClick={__v.m?.pilih} style={__v.m?.g}>
                <span style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={__v.m?.d} />
                  <span style={{ flex: "1" }}>
                    <span style={{ display: "block", fontWeight: "800", fontSize: "18px" }}>
                      {"Member Reguler"}
                    </span>
                    <span style={{ display: "block", marginTop: "2px", color: "#4E6158", fontSize: "15px" }}>
                      {"Per bulan, semua audio dan program Reguler"}
                    </span>
                  </span>
                  <span style={{ flex: "none", fontWeight: "800" }}>
                    {"Rp49.000"}
                  </span>
                </span>
              </button>
              <button role="radio" aria-checked={__v.u?.sel} onClick={__v.u?.pilih} style={__v.u?.g}>
                <span style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <span style={__v.u?.d} />
                  <span style={{ flex: "1" }}>
                    <span style={{ display: "block", fontWeight: "800", fontSize: "18px" }}>
                      {"Satu audio saja"}
                    </span>
                    <span style={{ display: "block", marginTop: "2px", color: "#4E6158", fontSize: "15px" }}>
                      {"Per audio, milik selamanya"}
                    </span>
                  </span>
                  <span style={{ flex: "none", fontWeight: "800" }}>
                    {"Rp99.000"}
                  </span>
                </span>
              </button>
            </div>
          </div>
          {" "}
        </div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 26px", background: "#F2F5F0", borderTop: "1px solid #D5DED6" }}>
          <DcLink href="RingkasanPesanan.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
            {__v.tombol}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
