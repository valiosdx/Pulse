// Generated from the design artboard SebelumMulai.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './SebelumMulai.css';

export default class SebelumMulai extends DCLogic {
  state = { j: '21.00' };
  renderVals() {
    return { jam: ['20.30', '21.00', '21.30', '22.00'].map(t => { const on = t === this.state.j; return { t, sel: on, pilih: () => this.setState({ j: t }),
      g: { minHeight: 48, borderRadius: 24, border: on ? '2px solid #0B6E49' : '1px solid #C9D5CB', background: on ? '#E2ECE3' : '#FFFFFF', color: on ? '#0B5A3C' : '#13261E', fontWeight: 800, fontSize: 15 } }; }) };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="SebelumMulai" title="Sebelum mulai" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 110px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="BayarBerhasil.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 32px" }}>
            <svg aria-hidden="true" viewBox="0 0 350 120" width="100%" style={{ display: "block", borderRadius: "26px" }}>
              <rect width="350" height="120" fill="#22406E" />
              <circle cx="40" cy="30" r="1.6" fill="#F2E6C6" opacity=".75" />
              <circle cx="120" cy="20" r="1.3" fill="#F2E6C6" opacity=".75" />
              <circle cx="300" cy="36" r="1.6" fill="#F2E6C6" opacity=".75" />
              <circle cx="210" cy="60" r="1.2" fill="#F2E6C6" opacity=".75" />
              <circle cx="270" cy="56" r="20" fill="#F2E6C6" />
              <circle cx="279" cy="50" r="17" fill="#22406E" />
              <rect y="96" width="350" height="24" fill="#1F5E45" />
              <g transform="translate(175 98) scale(1.3)">
                <path d="M0 0 V-16" stroke="#2F8A5E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
                <path d="M0 -12 Q-10 -14 -13 -24 Q-3 -22 0 -12 Z" fill="#44A477" />
                <path d="M0 -12 Q10 -14 13 -24 Q3 -22 0 -12 Z" fill="#44A477" />
              </g>
            </svg>
            <div style={{ marginTop: "20px" }}>
              <div style={{ fontSize: "15px", fontWeight: "700", color: "#8A6412" }}>
                {"Audio 1 dari 7"}
              </div>
            </div>
            <h1 style={{ margin: "4px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Introvert Juga Bisa FYP"}
            </h1>
            <p style={{ margin: "8px 0 0", color: "#4E6158", fontSize: "16px" }}>
              {"Malam ini, cukup dengarkan sampai selesai."}
            </p>
            <h2 style={{ margin: "28px 0 0px", fontSize: "18px", fontWeight: "800" }}>
              {"Tujuh malam pertama"}
            </h2>
            <ol aria-label="Malam 1 Kamis 12 November, tuntas Rabu 18 November" style={{ listStyle: "none", margin: "14px 0 0", padding: "0", display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: "6px" }}>
              <li style={{ background: "#0B6E49", color: "#FFFFFF", borderRadius: "14px", padding: "8px 0", textAlign: "center" }}>
                <span style={{ display: "block", fontSize: "12px", fontWeight: "700", opacity: ".85" }}>
                  {"Kam"}
                </span>
                <span style={{ display: "block", fontSize: "18px", fontWeight: "800" }}>
                  {"12"}
                </span>
              </li>
              <li style={{ background: "#FFFFFF", color: "#13261E", boxShadow: "inset 0 0 0 1px #D5DED6", borderRadius: "14px", padding: "8px 0", textAlign: "center" }}>
                <span style={{ display: "block", fontSize: "12px", fontWeight: "700", opacity: ".85" }}>
                  {"Jum"}
                </span>
                <span style={{ display: "block", fontSize: "18px", fontWeight: "800" }}>
                  {"13"}
                </span>
              </li>
              <li style={{ background: "#FFFFFF", color: "#13261E", boxShadow: "inset 0 0 0 1px #D5DED6", borderRadius: "14px", padding: "8px 0", textAlign: "center" }}>
                <span style={{ display: "block", fontSize: "12px", fontWeight: "700", opacity: ".85" }}>
                  {"Sab"}
                </span>
                <span style={{ display: "block", fontSize: "18px", fontWeight: "800" }}>
                  {"14"}
                </span>
              </li>
              <li style={{ background: "#FFFFFF", color: "#13261E", boxShadow: "inset 0 0 0 1px #D5DED6", borderRadius: "14px", padding: "8px 0", textAlign: "center" }}>
                <span style={{ display: "block", fontSize: "12px", fontWeight: "700", opacity: ".85" }}>
                  {"Min"}
                </span>
                <span style={{ display: "block", fontSize: "18px", fontWeight: "800" }}>
                  {"15"}
                </span>
              </li>
              <li style={{ background: "#FFFFFF", color: "#13261E", boxShadow: "inset 0 0 0 1px #D5DED6", borderRadius: "14px", padding: "8px 0", textAlign: "center" }}>
                <span style={{ display: "block", fontSize: "12px", fontWeight: "700", opacity: ".85" }}>
                  {"Sen"}
                </span>
                <span style={{ display: "block", fontSize: "18px", fontWeight: "800" }}>
                  {"16"}
                </span>
              </li>
              <li style={{ background: "#FFFFFF", color: "#13261E", boxShadow: "inset 0 0 0 1px #D5DED6", borderRadius: "14px", padding: "8px 0", textAlign: "center" }}>
                <span style={{ display: "block", fontSize: "12px", fontWeight: "700", opacity: ".85" }}>
                  {"Sel"}
                </span>
                <span style={{ display: "block", fontSize: "18px", fontWeight: "800" }}>
                  {"17"}
                </span>
              </li>
              <li style={{ background: "#F7EFD9", color: "#7A5A12", boxShadow: "inset 0 0 0 2px #B8862B", borderRadius: "14px", padding: "8px 0", textAlign: "center" }}>
                <span style={{ display: "block", fontSize: "12px", fontWeight: "700", opacity: ".85" }}>
                  {"Rab"}
                </span>
                <span style={{ display: "block", fontSize: "18px", fontWeight: "800" }}>
                  {"18"}
                </span>
              </li>
            </ol>
            <div style={{ marginTop: "8px", display: "flex", justifyContent: "space-between", fontSize: "13px", fontWeight: "700" }}>
              <span style={{ color: "#0B6E49" }}>
                {"Malam ini"}
              </span>
              <span style={{ color: "#7A5A12" }}>
                {"Tuntas, insyaAllah"}
              </span>
            </div>
            <h2 style={{ margin: "28px 0 0px", fontSize: "18px", fontWeight: "800" }}>
              {"Ingatkan saya pukul"}
            </h2>
            <div role="radiogroup" aria-label="Jam pengingat" style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "8px" }}>
              {(__v.jam || []).map((o, $index) => (
                <React.Fragment key={$index}>
                  <button role="radio" aria-checked={o?.sel} onClick={o?.pilih} style={o?.g}>
                    {o?.t}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <p style={{ margin: "18px 0 0", color: "#4E6158", fontSize: "15px" }}>
              {"Terlewat semalam? Lanjutkan besok."}
            </p>
          </div>
          {" "}
        </div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 26px", background: "#F2F5F0", borderTop: "1px solid #D5DED6" }}>
          <DcLink href="TitikAwal.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
            {"Lanjut, 4 pertanyaan singkat"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
