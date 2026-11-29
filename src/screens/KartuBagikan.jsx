// Generated from the design artboard KartuBagikan.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './KartuBagikan.css';

export default class KartuBagikan extends DCLogic {
  state = { fmt: 'kotak', angka: true };
  renderVals() {
    const s = this.state, on = { background: '#FFFFFF', color: '#13261E', boxShadow: '0 1px 3px rgba(19,38,30,.15)' }, off = { background: 'transparent', color: '#4E6158', boxShadow: 'none' };
    const base = { flex: 1, minHeight: 44, border: 0, borderRadius: 22, fontWeight: 800, fontSize: 15 };
    return { kotak: s.fmt === 'kotak', story: s.fmt === 'story', angka: s.angka, tanpa: !s.angka,
      gK: Object.assign({}, base, s.fmt === 'kotak' ? on : off), gS: Object.assign({}, base, s.fmt === 'story' ? on : off),
      pilihK: () => this.setState({ fmt: 'kotak' }), pilihS: () => this.setState({ fmt: 'story' }),
      tog: () => this.setState(x => ({ angka: !x.angka })),
      track: { position: 'relative', flex: 'none', width: 52, height: 32, borderRadius: 16, border: 0, padding: 0, background: s.angka ? '#0B6E49' : '#B9C9BC', transition: 'background .2s' },
      knob: { position: 'absolute', top: 3, left: s.angka ? 23 : 3, width: 26, height: 26, borderRadius: 13, background: '#FFFFFF', boxShadow: '0 1px 3px rgba(0,0,0,.25)', transition: 'left .2s' } };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="KartuBagikan" title="Bagikan" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "8px 20px 40px" }}>
            <header style={{ display: "flex", alignItems: "center", minHeight: "56px" }}>
              <DcLink href="TumbuhRokok.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "4px", minHeight: "48px", marginLeft: "-6px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="m15 18-6-6 6-6" />
                </svg>
                {"Kembali"}
              </DcLink>
              <span style={{ flex: "1" }} />
            </header>
            <h1 style={{ margin: "4px 0 0", fontSize: "28px", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Bagikan"}
            </h1>
            <div style={{ marginTop: "8px", display: "flex", padding: "4px", borderRadius: "26px", background: "#E2E9E3" }}>
              <button onClick={__v.pilihK} style={__v.gK}>
                {"Kotak"}
              </button>
              <button onClick={__v.pilihS} style={__v.gS}>
                {"Story"}
              </button>
            </div>
            <div style={{ marginTop: "22px", height: "430px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {__v.kotak ? (
                <>
                  <div style={{ position: "relative", width: "300px", height: "300px", borderRadius: "26px", overflow: "hidden", background: "#0A2A1E", color: "#F2EDE0", boxShadow: "0 20px 40px -16px rgba(10,42,30,.55)" }}>
                    <svg aria-hidden="true" viewBox="0 0 300 300" width="300" height="300" style={{ position: "absolute", inset: "0", display: "block" }}>
                      <circle cx="150" cy="26" r="1.6" fill="#F2E6C6" opacity=".75" />
                      <circle cx="270" cy="40" r="1.6" fill="#F2E6C6" opacity=".75" />
                      <circle cx="230" cy="120" r="1.2" fill="#F2E6C6" opacity=".75" />
                      <circle cx="200" cy="180" r="1.1" fill="#F2E6C6" opacity=".75" />
                      <circle cx="242.0" cy="202.0" r="32.0" fill="#F2E9D2" />
                      <rect y="260.0" width="300" height="40.0" fill="#0F4A35" />
                      <g transform="translate(207.2 183.44) scale(0.58)">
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
                    <div style={{ position: "absolute", left: "20px", width: "170px", top: "20px", bottom: "56px", display: "flex", flexDirection: "column" }}>
                      <div style={{ fontSize: "13px", fontWeight: "800", color: "#E3C17A" }}>
                        {"Mashraf"}
                      </div>
                      <span style={{ flex: "1" }} />
                      {__v.angka ? (
                        <>
                          <div style={{ fontSize: "48px", fontWeight: "800", letterSpacing: "-.05em", lineHeight: ".95" }}>
                            {"40 hari"}
                          </div>
                          <div style={{ marginTop: "4px", fontSize: "15px", fontWeight: "700", color: "#CFE0D3" }}>
                            {"tanpa rokok"}
                          </div>
                          <div style={{ marginTop: "12px", width: "112px", height: "28px" }}>
                            <svg aria-hidden="true" viewBox="0 0 140 28" width="100%" height="28" preserveAspectRatio="none" style={{ display: "block" }}>
                              <rect x="1.3" y="4.0" width="4.5" height="24.0" rx="2.1" fill="#E3C17A" />
                              <rect x="8.3" y="7.4" width="4.5" height="20.6" rx="2.1" fill="#E3C17A" />
                              <rect x="15.3" y="10.9" width="4.5" height="17.1" rx="2.1" fill="#E3C17A" />
                              <rect x="22.3" y="14.3" width="4.5" height="13.7" rx="2.1" fill="#E3C17A" />
                              <rect x="29.3" y="17.7" width="4.5" height="10.3" rx="2.1" fill="#E3C17A" />
                              <rect x="36.3" y="21.1" width="4.5" height="6.9" rx="2.1" fill="#E3C17A" />
                              <rect x="43.3" y="24.6" width="4.5" height="3.4" rx="2.1" fill="#E3C17A" />
                              <rect x="50.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="57.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="64.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="71.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="78.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="85.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="92.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="99.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="106.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="113.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="120.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="127.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="134.3" y="25.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                            </svg>
                          </div>
                        </>
                      ) : null}
                      {__v.tanpa ? (
                        <>
                          <div style={{ fontSize: "40px", fontWeight: "800", letterSpacing: "-.04em", lineHeight: "1" }}>
                            {"Bebas"}
                            <br />
                            {"rokok."}
                          </div>
                        </>
                      ) : null}
                      <div style={{ marginTop: "12px", fontSize: "16px", fontWeight: "800", color: "#E3C17A", lineHeight: "1.15" }}>
                        {"Bukan perokok lagi."}
                      </div>
                    </div>
                  </div>
                </>
              ) : null}
              {__v.story ? (
                <>
                  <div style={{ position: "relative", width: "236px", height: "420px", borderRadius: "20px", overflow: "hidden", background: "#0A2A1E", color: "#F2EDE0", boxShadow: "0 20px 40px -16px rgba(10,42,30,.55)" }}>
                    <svg aria-hidden="true" viewBox="0 0 236 420" width="236" height="420" style={{ position: "absolute", inset: "0", display: "block" }}>
                      <circle cx="118" cy="20" r="1.6" fill="#F2E6C6" opacity=".75" />
                      <circle cx="212" cy="31" r="1.6" fill="#F2E6C6" opacity=".75" />
                      <circle cx="180" cy="168" r="1.2" fill="#F2E6C6" opacity=".75" />
                      <circle cx="157" cy="252" r="1.1" fill="#F2E6C6" opacity=".75" />
                      <circle cx="118.0" cy="126.0" r="75.5" fill="#E3C17A" opacity=".14" />
                      <circle cx="118.0" cy="126.0" r="58.2" fill="#E3C17A" opacity=".18" />
                      <circle cx="118.0" cy="126.0" r="42.5" fill="#F2E9D2" />
                      <circle cx="190.4" cy="342.9" r="25.2" fill="#F2E9D2" />
                      <rect y="388.5" width="236" height="31.5" fill="#0F4A35" />
                      <g transform="translate(162.99733333333333 328.3061333333334) scale(0.4562666666666666)">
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
                    <div style={{ position: "absolute", left: "16px", width: "134px", top: "16px", bottom: "44px", display: "flex", flexDirection: "column" }}>
                      <div style={{ fontSize: "10px", fontWeight: "800", color: "#E3C17A" }}>
                        {"Mashraf"}
                      </div>
                      <span style={{ flex: "1" }} />
                      {__v.angka ? (
                        <>
                          <div style={{ fontSize: "38px", fontWeight: "800", letterSpacing: "-.05em", lineHeight: ".95" }}>
                            {"40 hari"}
                          </div>
                          <div style={{ marginTop: "4px", fontSize: "12px", fontWeight: "700", color: "#CFE0D3" }}>
                            {"tanpa rokok"}
                          </div>
                          <div style={{ marginTop: "9px", width: "88px", height: "22px" }}>
                            <svg aria-hidden="true" viewBox="0 0 140 22" width="100%" height="22" preserveAspectRatio="none" style={{ display: "block" }}>
                              <rect x="1.3" y="4.0" width="4.5" height="18.0" rx="2.1" fill="#E3C17A" />
                              <rect x="8.3" y="6.6" width="4.5" height="15.4" rx="2.1" fill="#E3C17A" />
                              <rect x="15.3" y="9.1" width="4.5" height="12.9" rx="2.1" fill="#E3C17A" />
                              <rect x="22.3" y="11.7" width="4.5" height="10.3" rx="2.1" fill="#E3C17A" />
                              <rect x="29.3" y="14.3" width="4.5" height="7.7" rx="2.1" fill="#E3C17A" />
                              <rect x="36.3" y="16.9" width="4.5" height="5.1" rx="2.1" fill="#E3C17A" />
                              <rect x="43.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#E3C17A" />
                              <rect x="50.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="57.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="64.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="71.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="78.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="85.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="92.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="99.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="106.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="113.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="120.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="127.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                              <rect x="134.3" y="19.0" width="4.5" height="3.0" rx="2.1" fill="#4C7A63" />
                            </svg>
                          </div>
                        </>
                      ) : null}
                      {__v.tanpa ? (
                        <>
                          <div style={{ fontSize: "31px", fontWeight: "800", letterSpacing: "-.04em", lineHeight: "1" }}>
                            {"Bebas"}
                            <br />
                            {"rokok."}
                          </div>
                        </>
                      ) : null}
                      <div style={{ marginTop: "9px", fontSize: "13px", fontWeight: "800", color: "#E3C17A", lineHeight: "1.15" }}>
                        {"Bukan perokok lagi."}
                      </div>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
            <div style={{ marginTop: "14px", display: "flex", alignItems: "center", gap: "12px", padding: "12px 16px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <span style={{ flex: "1", fontWeight: "800" }}>
                {"Tampilkan angka"}
              </span>
              <button role="switch" aria-checked={__v.angka} aria-label="Tampilkan angka" onClick={__v.tog} style={__v.track}>
                <span style={__v.knob} />
              </button>
            </div>
            <div style={{ marginTop: "22px", display: "flex" }}>
              <DcLink href="Tumbuh.dc.html" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", textDecoration: "none", color: "#13261E", fontSize: "13px", fontWeight: "800" }}>
                <span style={{ width: "58px", height: "58px", borderRadius: "50%", background: "#DDEFE2", color: "#0B6E49", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2.4" style={{ display: "block" }}>
                    <circle cx="12" cy="12" r="9" />
                  </svg>
                </span>
                {"Status"}
              </DcLink>
              <DcLink href="Tumbuh.dc.html" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", textDecoration: "none", color: "#13261E", fontSize: "13px", fontWeight: "800" }}>
                <span style={{ width: "58px", height: "58px", borderRadius: "50%", background: "#F7EFD9", color: "#7A5A12", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" style={{ display: "block" }}>
                    <rect x="4" y="4" width="16" height="16" rx="5" />
                    <circle cx="12" cy="12" r="3.6" />
                  </svg>
                </span>
                {"Story"}
              </DcLink>
              <DcLink href="Tumbuh.dc.html" style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", textDecoration: "none", color: "#13261E", fontSize: "13px", fontWeight: "800" }}>
                <span style={{ width: "58px", height: "58px", borderRadius: "50%", background: "#E2E9E3", color: "#13261E", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                    <path d="M12 3v12" />
                    <path d="m7 10 5 5 5-5" />
                    <path d="M5 21h14" />
                  </svg>
                </span>
                {"Simpan"}
              </DcLink>
            </div>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
