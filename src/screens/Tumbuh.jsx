// Hand-edited screen (owner decisions, November 2026). Based on the design
// artboard Tumbuh.dc.html. tools/dc2react.py does not overwrite this file.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Tumbuh.css';

export default class Tumbuh extends DCLogic {
  state = { i: 0 };
  componentDidMount() { this.t = setInterval(() => this.setState(s => ({ i: (s.i + 1) % 3 })), 4200); }
  componentWillUnmount() { clearInterval(this.t); }
  renderVals() {
    const L = [{"k": "Faris, hari ke-74", "id": "Penjaga tahajud.", "s": "30 malam tanpa terputus"}, {"k": "Faris, hari ke-74", "id": "Bukan perokok lagi.", "s": "40 hari bebas rokok"}, {"k": "Faris, hari ke-74", "id": "Kreator yang konsisten.", "s": "100 rb orang mengikuti karya Anda"}], s = this.state, c = L[s.i];
    const dots = L.map((_, j) => ({ go: () => this.setState({ i: j }), lbl: 'Identitas ' + (j + 1),
      g: { width: j === s.i ? 22 : 8, height: 8, borderRadius: 4, border: 0, padding: 0, background: j === s.i ? '#E3C17A' : 'rgba(242,230,198,.35)', transition: 'width .3s ease' } }));
    return { k: c.k, id: c.id, sub: c.s, dots };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Tumbuh" title="Tumbuh" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0", overflowY: "auto", paddingBottom: "116px", boxSizing: "border-box", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "12px 20px 32px" }}>
            <header style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "56px" }}>
              <h1 style={{ margin: "0", fontSize: "28px", fontWeight: "800", letterSpacing: "-.02em" }}>
                {"Tumbuh"}
              </h1>
              <span style={{ flex: "1" }} />
              <DcLink href="Akun.dc.html" aria-label="Akun" style={{ width: "44px", height: "44px", borderRadius: "22px", background: "#E2ECE3", color: "#0B6E49", fontWeight: "800", fontSize: "17px", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
                {"F"}
              </DcLink>
            </header>
            <section aria-label="Siapa Anda sekarang" style={{ position: "relative", marginTop: "4px", height: "272px", borderRadius: "30px", overflow: "hidden", background: "#0A2A1E", color: "#F2EDE0" }}>
              <svg aria-hidden="true" viewBox="0 0 350 272" width="100%" height="272" style={{ position: "absolute", inset: "0", display: "block" }}>
                <circle cx="30" cy="30" r="1.6" fill="#F2E6C6" opacity=".75" />
                <circle cx="120" cy="22" r="1.2" fill="#F2E6C6" opacity=".75" />
                <circle cx="190" cy="54" r="1.4" fill="#F2E6C6" opacity=".75" />
                <circle cx="330" cy="30" r="1.6" fill="#F2E6C6" opacity=".75" />
                <circle cx="300" cy="120" r="1.2" fill="#F2E6C6" opacity=".75" />
                <circle cx="160" cy="100" r="1.1" fill="#F2E6C6" opacity=".75" />
                <circle cx="262" cy="118" r="70" fill="#E3C17A" opacity=".18" className="halo" />
                <circle cx="262" cy="118" r="52" fill="#F2E9D2" />
                <rect y="226" width="350" height="46" fill="#0F4A35" />
                <g className="goyang" style={{ transformOrigin: "262px 226px" }}>
                  <g transform="translate(202.0 94.0) scale(1.0)">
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
                </g>
              </svg>
              <div style={{ position: "absolute", left: "22px", right: "150px", top: "22px", bottom: "58px", display: "flex", flexDirection: "column" }}>
                <div style={{ color: "#E3C17A", fontSize: "14px", fontWeight: "800" }}>
                  {__v.k}
                </div>
                <span style={{ flex: "1" }} />
                <div style={{ fontSize: "30px", fontWeight: "800", lineHeight: "1.08", letterSpacing: "-.025em" }}>
                  {__v.id}
                </div>
                <div style={{ marginTop: "8px", color: "#CFE0D3", fontSize: "14px", fontWeight: "600", lineHeight: "1.3" }}>
                  {__v.sub}
                </div>
              </div>
              <div style={{ position: "absolute", left: "22px", bottom: "14px", display: "flex", gap: "6px", alignItems: "center" }}>
                {(__v.dots || []).map((d, $index) => (
                  <React.Fragment key={$index}>
                    <button aria-label={d?.lbl} onClick={d?.go} style={d?.g} />
                  </React.Fragment>
                ))}
              </div>
            </section>
            <DcLink href="CekDiriTumbuh.dc.html" style={{ display: "block", marginTop: "14px", padding: "16px 14px 14px", textDecoration: "none", color: "#13261E", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <div style={{ display: "flex", alignItems: "center", padding: "0 4px" }}>
                <span style={{ fontWeight: "800", fontSize: "17px" }}>
                  {"Hari ini"}
                </span>
                <span style={{ flex: "1" }} />
                <span style={{ padding: "5px 12px", borderRadius: "999px", background: "#F7EFD9", color: "#7A5A12", fontSize: "13px", fontWeight: "800" }}>
                  {"5 waktu lengkap"}
                </span>
              </div>
              <div style={{ marginTop: "14px", display: "flex" }}>
                <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#0B6E49", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#4E6158" }}>
                    {"Subuh"}
                  </span>
                </div>
                <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#0B6E49", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#4E6158" }}>
                    {"Zuhur"}
                  </span>
                </div>
                <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#0B6E49", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#4E6158" }}>
                    {"Asar"}
                  </span>
                </div>
                <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#0B6E49", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#4E6158" }}>
                    {"Magrib"}
                  </span>
                </div>
                <div style={{ flex: "1", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#0B6E49", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  <span style={{ fontSize: "12px", fontWeight: "700", color: "#4E6158" }}>
                    {"Isya"}
                  </span>
                </div>
              </div>
            </DcLink>
            <h2 style={{ margin: "30px 0 0px", fontSize: "18px", fontWeight: "800" }}>
              {"Perubahan Anda"}
            </h2>
            <div style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
              <DcLink href="TumbuhTahajud.dc.html" style={{ position: "relative", display: "flex", flexDirection: "column", minHeight: "196px", padding: "16px", borderRadius: "24px", overflow: "hidden", textDecoration: "none", background: "#13213A", color: "#F2EDE0" }}>
                <span style={{ fontSize: "38px", fontWeight: "800", letterSpacing: "-.04em", lineHeight: "1" }}>
                  {"30"}
                </span>
                <span style={{ marginTop: "4px", fontSize: "14px", fontWeight: "700", lineHeight: "1.25", color: "#A3B1C2" }}>
                  {"malam tahajud"}
                </span>
                <span style={{ flex: "1" }} />
                <svg aria-hidden="true" viewBox="0 0 30 30" width="26" height="26" style={{ position: "absolute", right: "14px", top: "14px" }}>
                  <circle cx="15" cy="15" r="11" fill="#F2E6C6" />
                  <circle cx="19.62" cy="11.7" r="9.459999999999999" fill="#13213A" />
                </svg>
                <svg aria-hidden="true" viewBox="0 0 127 35" width="127" height="35" style={{ display: "block" }}>
                  <rect x="0" y="0" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="13" y="0" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="26" y="0" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="39" y="0" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="52" y="0" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="66" y="0" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="79" y="0" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="92" y="0" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="105" y="0" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="118" y="0" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="0" y="13" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="13" y="13" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="26" y="13" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="39" y="13" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="52" y="13" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="66" y="13" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="79" y="13" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="92" y="13" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="105" y="13" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="118" y="13" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="0" y="26" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="13" y="26" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="26" y="26" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="39" y="26" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="52" y="26" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="66" y="26" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="79" y="26" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="92" y="26" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="105" y="26" width="9" height="9" rx="4.5" fill="#E3C17A" />
                  <rect x="118" y="26" width="9" height="9" rx="4.5" fill="#E3C17A" />
                </svg>
              </DcLink>
              <DcLink href="TumbuhRokok.dc.html" style={{ position: "relative", display: "flex", flexDirection: "column", minHeight: "196px", padding: "16px", borderRadius: "24px", overflow: "hidden", textDecoration: "none", background: "#DDEFE2", color: "#0B3D2A" }}>
                <span style={{ fontSize: "38px", fontWeight: "800", letterSpacing: "-.04em", lineHeight: "1" }}>
                  {"40"}
                </span>
                <span style={{ marginTop: "4px", fontSize: "14px", fontWeight: "700", lineHeight: "1.25", color: "#2F6B4C" }}>
                  {"hari tanpa rokok"}
                </span>
                <span style={{ flex: "1" }} />
                <div style={{ height: "56px" }}>
                  <svg aria-hidden="true" viewBox="0 0 140 56" width="100%" height="56" preserveAspectRatio="none" style={{ display: "block" }}>
                    <rect x="1.0" y="4.0" width="3.7" height="52.0" rx="1.7" fill="#2F8A5E" />
                    <rect x="6.9" y="10.5" width="3.7" height="45.5" rx="1.7" fill="#2F8A5E" />
                    <rect x="12.7" y="17.0" width="3.7" height="39.0" rx="1.7" fill="#2F8A5E" />
                    <rect x="18.6" y="23.5" width="3.7" height="32.5" rx="1.7" fill="#2F8A5E" />
                    <rect x="24.4" y="30.0" width="3.7" height="26.0" rx="1.7" fill="#2F8A5E" />
                    <rect x="30.2" y="36.5" width="3.7" height="19.5" rx="1.7" fill="#2F8A5E" />
                    <rect x="36.0" y="43.0" width="3.7" height="13.0" rx="1.7" fill="#2F8A5E" />
                    <rect x="41.9" y="49.5" width="3.7" height="6.5" rx="1.7" fill="#2F8A5E" />
                    <rect x="47.7" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="53.5" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="59.4" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="65.2" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="71.0" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="76.9" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="82.7" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="88.5" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="94.4" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="100.2" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="106.0" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="111.9" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="117.7" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="123.5" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="129.4" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                    <rect x="135.2" y="53.0" width="3.7" height="3.0" rx="1.7" fill="#9CCBA8" />
                  </svg>
                </div>
              </DcLink>
              <DcLink href="TumbuhKarya.dc.html" style={{ position: "relative", display: "flex", flexDirection: "column", minHeight: "196px", padding: "16px", borderRadius: "24px", overflow: "hidden", textDecoration: "none", background: "#F7EFD9", color: "#3F2D07" }}>
                <span style={{ fontSize: "38px", fontWeight: "800", letterSpacing: "-.04em", lineHeight: "1" }}>
                  {"100rb"}
                </span>
                <span style={{ marginTop: "4px", fontSize: "14px", fontWeight: "700", lineHeight: "1.25", color: "#7A5A12" }}>
                  {"pengikut baru"}
                </span>
                <span style={{ flex: "1" }} />
                <div style={{ height: "62px" }}>
                  <svg aria-hidden="true" viewBox="0 0 140 62" width="100%" height="62" style={{ display: "block", overflow: "visible" }}>
                    <path d="M4.0 57.4 C9.5 57.4, 9.5 57.2, 15.0 57.2 C20.5 57.2, 20.5 56.9, 26.0 56.9 C31.5 56.9, 31.5 56.5, 37.0 56.5 C42.5 56.5, 42.5 55.8, 48.0 55.8 C53.5 55.8, 53.5 54.8, 59.0 54.8 C64.5 54.8, 64.5 53.4, 70.0 53.4 C75.5 53.4, 75.5 51.5, 81.0 51.5 C86.5 51.5, 86.5 48.3, 92.0 48.3 C97.5 48.3, 97.5 43.4, 103.0 43.4 C108.5 43.4, 108.5 35.9, 114.0 35.9 C119.5 35.9, 119.5 24.0, 125.0 24.0 C130.5 24.0, 130.5 4.0, 136.0 4.0 L136.0 62 L4.0 62 Z" fill="rgba(201,154,46,.2)" />
                    <path d="M4.0 57.4 C9.5 57.4, 9.5 57.2, 15.0 57.2 C20.5 57.2, 20.5 56.9, 26.0 56.9 C31.5 56.9, 31.5 56.5, 37.0 56.5 C42.5 56.5, 42.5 55.8, 48.0 55.8 C53.5 55.8, 53.5 54.8, 59.0 54.8 C64.5 54.8, 64.5 53.4, 70.0 53.4 C75.5 53.4, 75.5 51.5, 81.0 51.5 C86.5 51.5, 86.5 48.3, 92.0 48.3 C97.5 48.3, 97.5 43.4, 103.0 43.4 C108.5 43.4, 108.5 35.9, 114.0 35.9 C119.5 35.9, 119.5 24.0, 125.0 24.0 C130.5 24.0, 130.5 4.0, 136.0 4.0" fill="none" stroke="#B07D1B" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="136.0" cy="4.0" r="9" fill="#C99A2E" opacity=".25" className="halo" />
                    <circle cx="136.0" cy="4.0" r="5" fill="#C99A2E" stroke="#FFFFFF" strokeWidth="2" />
                  </svg>
                </div>
              </DcLink>
              <DcLink href="DaftarProgram.dc.html" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", minHeight: "196px", borderRadius: "24px", border: "2px dashed #B9C9BC", color: "#0B6E49", textDecoration: "none", textAlign: "center" }}>
                <svg aria-hidden="true" viewBox="0 0 60 60" width="56" height="56" style={{ display: "block" }}>
                  <circle cx="30" cy="30" r="28" fill="#E2ECE3" />
                  <ellipse cx="30" cy="34" rx="7.0" ry="9.1" fill="#8A6A3C" />
                  <path d="M30 14v10M25 19h10" stroke="#0B6E49" strokeWidth="3" strokeLinecap="round" />
                </svg>
                <span style={{ fontWeight: "800", fontSize: "15px", lineHeight: "1.25" }}>
                  {"Tanam"}
                  <br />
                  {"yang baru"}
                </span>
              </DcLink>
            </div>
            <h2 style={{ margin: "30px 0 0px", fontSize: "18px", fontWeight: "800" }}>
              {"Sedang dijalani"}
            </h2>
            <DcLink href="IsiProgram.dc.html" style={{ marginTop: "12px", display: "flex", alignItems: "center", gap: "14px", padding: "12px", textDecoration: "none", color: "#13261E", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
              <span style={{ flex: "none", width: "56px", height: "56px", borderRadius: "16px", overflow: "hidden" }}>
                <svg aria-hidden="true" viewBox="0 0 350 176" preserveAspectRatio="xMaxYMid slice" style={{ display: "block", width: "100%", height: "100%" }}>
                  <rect width="350" height="176" fill="#8E5068" />
                  <circle cx="262" cy="84" r="44" fill="none" stroke="#F6DDE4" strokeWidth="8" />
                  <rect y="140" width="350" height="36" fill="#6E3B50" />
                  <path d="M262 116 L242 140 M262 116 V140 M262 116 L282 140" stroke="#2A1620" strokeWidth="4" strokeLinecap="round" fill="none" />
                  <rect x="244" y="54" width="36" height="64" rx="7" fill="#2A1620" />
                  <rect x="248" y="60" width="28" height="46" rx="3" fill="#F6DDE4" opacity=".28" />
                  <circle cx="262" cy="111" r="2.5" fill="#F6DDE4" />
                </svg>
              </span>
              <span style={{ flex: "1", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Introvert Content Creator"}
                </span>
                <span style={{ display: "block", marginTop: "8px", height: "6px", borderRadius: "3px", background: "#D5DED6" }}>
                  <span style={{ display: "block", width: "33%", height: "100%", borderRadius: "3px", background: "#0B6E49" }} />
                </span>
                <span style={{ display: "block", marginTop: "6px", color: "#4E6158", fontSize: "13px", fontWeight: "700" }}>
                  {"hari 16 dari 49"}
                </span>
              </span>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none", color: "#4E6158" }}>
                <path d="m9 18 6-6-6-6" />
              </svg>
            </DcLink>
            <h2 style={{ margin: "30px 0 10px", fontSize: "18px", fontWeight: "800" }}>
              {"Kebun Anda"}
            </h2>
            <figure style={{ margin: "0", borderRadius: "28px", overflow: "hidden" }}>
              <svg role="img" aria-label="Kebun kurma: pohon, tunas, dan benih" viewBox="0 0 350 190" width="100%" style={{ display: "block" }}>
                <rect width="350" height="190" fill="#E6F0E2" />
                <circle cx="278" cy="64" r="30" fill="#F6E7B8" />
                <ellipse cx="110" cy="172" rx="220" ry="60" fill="#D2E5CF" />
                <ellipse cx="300" cy="178" rx="170" ry="50" fill="#C4DCC3" />
                <rect y="150" width="350" height="40" fill="#A9CDAC" />
                <ellipse cx="26" cy="146" rx="5" ry="6.5" fill="#8A6A3C" />
                <ellipse cx="52" cy="146" rx="5" ry="6.5" fill="#8A6A3C" />
                <ellipse cx="78" cy="146" rx="5" ry="6.5" fill="#8A6A3C" />
                <ellipse cx="104" cy="146" rx="5" ry="6.5" fill="#8A6A3C" />
                <g transform="translate(144 150) scale(1)">
                  <path d="M0 0 V-16" stroke="#2F8A5E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
                  <path d="M0 -12 Q-10 -14 -13 -24 Q-3 -22 0 -12 Z" fill="#44A477" />
                  <path d="M0 -12 Q10 -14 13 -24 Q3 -22 0 -12 Z" fill="#44A477" />
                </g>
                <g transform="translate(176 150) scale(1)">
                  <path d="M0 0 V-16" stroke="#2F8A5E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
                  <path d="M0 -12 Q-10 -14 -13 -24 Q-3 -22 0 -12 Z" fill="#44A477" />
                  <path d="M0 -12 Q10 -14 13 -24 Q3 -22 0 -12 Z" fill="#44A477" />
                </g>
                <g>
                  <g transform="translate(194 84) scale(0.5)">
                    <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#7A5A2E" />
                    <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#1F7F56" />
                    <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#1F7F56" />
                    <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#2F8A5E" />
                    <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#2F8A5E" />
                    <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#44A477" />
                  </g>
                  <g transform="translate(232.8 68.2) scale(0.62)">
                    <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#7A5A2E" />
                    <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#1F7F56" />
                    <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#1F7F56" />
                    <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#2F8A5E" />
                    <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#2F8A5E" />
                    <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#44A477" />
                    <circle cx="53" cy="65" r="2.6" fill="#C99A2E" />
                    <circle cx="50" cy="70" r="2.6" fill="#C99A2E" />
                    <circle cx="55" cy="71" r="2.6" fill="#C99A2E" />
                    <circle cx="67" cy="65" r="2.6" fill="#C99A2E" />
                    <circle cx="70" cy="70" r="2.6" fill="#C99A2E" />
                    <circle cx="65" cy="71" r="2.6" fill="#C99A2E" />
                  </g>
                  <g transform="translate(286 84) scale(0.5)">
                    <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#7A5A2E" />
                    <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#0B6E49" />
                    <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#1F7F56" />
                    <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#1F7F56" />
                    <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#2F8A5E" />
                    <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#2F8A5E" />
                    <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#44A477" />
                  </g>
                </g>
              </svg>
            </figure>
            <p style={{ margin: "10px 0 0", color: "#4E6158", fontSize: "14px", fontWeight: "600", textAlign: "center" }}>
              {"3 pohon, 2 tunas, 4 benih"}
            </p>
          </div>
          {" "}
        </div>
        <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "120px", zIndex: "19", pointerEvents: "none", background: "linear-gradient(to top,#F2F5F0 30%,transparent)" }} />
        <div style={{ position: "absolute", left: "12px", right: "10px", bottom: "26px", display: "flex", gap: "8px", alignItems: "center", zIndex: "20" }}>
          <nav aria-label="Menu utama" style={{ flex: "1", minWidth: "0", display: "flex", padding: "5px", borderRadius: "999px", background: "rgba(252,252,250,.94)", border: "1px solid rgba(20,24,22,.08)", boxShadow: "0 10px 30px rgba(17,20,19,.10), 0 1px 2px rgba(17,20,19,.06)" }}>
            <DcLink href="Main.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#6B706D" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Beranda"}
              </span>
            </DcLink>
            <DcLink href="DaftarProgram.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#6B706D" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
                <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
                <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Program"}
              </span>
            </DcLink>
            <DcLink href="Audio.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#6B706D" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Audio"}
              </span>
            </DcLink>
            <DcLink href="Akun.dc.html" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "transparent", color: "#6B706D" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
              </svg>
              <span style={{ fontSize: "13px", fontWeight: "800", lineHeight: "1.1", textAlign: "center", whiteSpace: "nowrap" }}>
                {"Akun"}
              </span>
            </DcLink>
          </nav>
          <DcLink href="Tumbuh.dc.html" aria-current="page" className="tumbuh buka" style={{ position: "relative", flex: "none", alignSelf: "center", width: "74px", height: "74px", borderRadius: "50%", overflow: "hidden", background: "#0A2A1E", color: "#FFFFFF", textDecoration: "none", boxShadow: "0 0 0 3px #E3C17A,0 0 18px 5px rgba(240,200,110,.55)" }}>
            <span aria-hidden="true" style={{ position: "absolute", left: "20px", top: "15px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".8" }} />
            <span aria-hidden="true" style={{ position: "absolute", left: "59px", top: "28px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".8" }} />
            <span aria-hidden="true" style={{ position: "absolute", left: "11px", top: "33px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".8" }} />
            <span aria-hidden="true" style={{ position: "absolute", left: "20px", top: "12px", width: "34px", height: "34px", borderRadius: "50%", background: "#F4ECD6" }} />
            <svg aria-hidden="true" viewBox="0 0 74 43" width="74" height="43" style={{ position: "absolute", left: "0", top: "0", display: "block" }}>
              <g transform="translate(37 43)">
                <g className="goyang">
                  <path d="M0 1 C.6 -7 -.6 -15 0 -22.2" fill="none" stroke="#8A6A3C" strokeWidth="3" strokeLinecap="round" />
                  <g transform="translate(-18 -39.6) scale(.3)" strokeWidth="4" strokeLinejoin="round">
                    <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#2F8A5E" stroke="#2F8A5E" />
                    <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#2F8A5E" stroke="#2F8A5E" />
                    <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#3E9A6B" stroke="#3E9A6B" />
                    <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#3E9A6B" stroke="#3E9A6B" />
                    <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#4FA877" stroke="#4FA877" />
                    <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#4FA877" stroke="#4FA877" />
                    <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#6FBF8E" stroke="#6FBF8E" />
                  </g>
                  <circle cx="-2.4" cy="-19" r="1.5" fill="#E3C17A" />
                  <circle cx="2.4" cy="-19" r="1.5" fill="#E3C17A" />
                </g>
              </g>
            </svg>
            <span aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", top: "43px", bottom: "0", background: "#0B6E49" }} />
            <span style={{ position: "absolute", left: "0", right: "0", top: "45px", textAlign: "center", color: "#FFFFFF", fontSize: "12.5px", fontWeight: "800", lineHeight: "16px", whiteSpace: "nowrap" }}>
              {"Tumbuh"}
            </span>
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
