// Hand-edited screen (owner decisions, November 2026). Based on the design
// artboard Main.dc.html. tools/dc2react.py does not overwrite this file.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Main.css';

export default class Main extends DCLogic {
  state = { i: 0 };
  componentDidMount() {
    this._sentuh = 0;
    const diam = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!diam) this._timer = setInterval(() => {
      if (Date.now() - this._sentuh < 15000) return;
      this.setState(s => ({ i: (s.i + 1) % 4 }));
    }, 5000);
  }
  componentWillUnmount() { clearInterval(this._timer); }
  renderVals() {
    const i = this.state.i, N = 4;
    const ke = n => { this._sentuh = Date.now(); this.setState({ i: Math.max(0, Math.min(N - 1, n)) }); };
    const nama = ['Tumbuh dari dalam', 'Futuhat Rezeki Premium', 'Introvert Content Creator', 'Introvert Public Speaker'];
    return {
      gJalur: { display: 'flex', gap: 10, padding: '0 30px', transform: 'translateX(' + (-340 * i) + 'px)', transition: 'transform .45s ease' },
      tekan: e => { this._x = e.clientX; this._sentuh = Date.now(); },
      lepas: e => { if (this._x == null) return; const dx = e.clientX - this._x; this._x = null; if (dx < -40) ke(i + 1); else if (dx > 40) ke(i - 1); },
      titik: nama.map((l, n) => ({ label: 'Sorotan ' + (n + 1) + ': ' + l, pilih: () => ke(n), g: { display: 'block', height: 8, width: n === i ? 22 : 8, borderRadius: 4, background: n === i ? '#0B6E49' : '#B9CBBE', transition: 'width .3s ease' } }))
    };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Main" title="Beranda" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0", overflowY: "auto", paddingBottom: "116px", boxSizing: "border-box", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "12px 20px 32px" }}>
            {" "}
            <header style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "56px" }}>
              {" "}
              <span style={{ fontSize: "22px", fontWeight: "800", letterSpacing: "-.02em", color: "#0B6E49" }}>
                {"Mashraf"}
              </span>
              {" "}
              <span style={{ flex: "1" }} />
              {" "}
              <DcLink href="Akun.dc.html" aria-label="Akun" style={{ width: "44px", height: "44px", borderRadius: "22px", background: "#E2ECE3", color: "#0B6E49", fontWeight: "800", fontSize: "17px", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
                {"F"}
              </DcLink>
              {" "}
            </header>
            {" "}
            <div role="region" aria-label="Sorotan" onPointerDown={__v.tekan} onPointerUp={__v.lepas} style={{ margin: "10px -20px 0", overflow: "hidden", touchAction: "pan-y", userSelect: "none", WebkitUserSelect: "none", cursor: "grab" }}>
              {" "}
              <div style={__v.gJalur}>
                {" "}
                <section aria-label="Tumbuh dari dalam" style={{ flex: "0 0 330px", position: "relative", borderRadius: "32px", overflow: "hidden", display: "flex", flexDirection: "column", color: "#F4EEDC", background: "#06140F" }}>
                  {" "}
                  <div style={{ position: "relative", padding: "28px 24px 0", display: "flex", flexDirection: "column", gap: "10px" }}>
                    {" "}
                    <div style={{ fontSize: "15px", fontWeight: "700", color: "#9FC9B2" }}>
                      {"Assalamu'alaikum, Faris"}
                    </div>
                    {" "}
                    <h1 style={{ margin: "0", fontSize: "36px", lineHeight: "1.1", fontWeight: "700", letterSpacing: "-.025em", color: "#F7F2E4" }}>
                      {"Tumbuh dari dalam."}
                    </h1>
                    {" "}
                    <p style={{ margin: "2px 0 0", fontSize: "16px", lineHeight: "1.55", color: "#C9DCD0", maxWidth: "300px" }}>
                      {"Hari ke-16. Satu langkah kecil lagi siang ini: catat 3 ide konten."}
                    </p>
                    {" "}
                  </div>
                  {" "}
                  <div role="img" aria-label="Pohon kurma di depan bulan, dengan bayangannya di air" style={{ position: "relative", height: "220px", flex: "none", marginTop: "10px" }}>
                    {" "}
                    <div style={{ position: "absolute", left: "0", right: "0", top: "0", height: "130px", overflow: "hidden", background: "linear-gradient(180deg,#06140F 0%,#0A2A1E 55%,#14503A 100%)" }}>
                      {" "}
                      <span style={{ position: "absolute", left: "54px", top: "26px", width: "3px", height: "3px", borderRadius: "50%", background: "#F2E6C6", opacity: ".7" }} />
                      {" "}
                      <span style={{ position: "absolute", left: "112px", top: "58px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".6" }} />
                      {" "}
                      <span style={{ position: "absolute", left: "286px", top: "34px", width: "3px", height: "3px", borderRadius: "50%", background: "#F2E6C6", opacity: ".7" }} />
                      {" "}
                      <span style={{ position: "absolute", left: "322px", top: "78px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".5" }} />
                      {" "}
                      <span style={{ position: "absolute", left: "238px", top: "14px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".6" }} />
                      {" "}
                      <div style={{ position: "absolute", left: "50%", top: "56px", width: "120px", height: "120px", marginLeft: "-60px", borderRadius: "50%", background: "radial-gradient(circle at 40% 34%,#FFFFFF 0%,#FBF7EE 22%,#EFE6D2 46%,#DCD3BC 62%,rgba(220,211,188,0) 71%)", boxShadow: "0 0 60px 18px rgba(244,232,196,.2)" }} />
                      {" "}
                    </div>
                    {" "}
                    <div style={{ position: "absolute", left: "0", right: "0", top: "130px", bottom: "0", overflow: "hidden", background: "linear-gradient(180deg,#0F4A35 0%,#0A2E21 45%,#06140F 100%)" }}>
                      {" "}
                      <div style={{ position: "absolute", left: "50%", top: "-46px", width: "120px", height: "120px", marginLeft: "-60px", borderRadius: "50%", background: "radial-gradient(circle at 42% 64%,rgba(255,255,255,.7) 0%,rgba(247,241,224,.45) 30%,rgba(232,221,190,.2) 58%,rgba(232,221,190,0) 71%)", filter: "blur(3px)", opacity: ".7" }} />
                      {" "}
                      <div style={{ position: "absolute", inset: "0", background: "repeating-linear-gradient(180deg,rgba(244,238,220,0) 0 6px,rgba(244,238,220,.05) 6px 7px)" }} />
                      {" "}
                      <svg viewBox="0 0 120 132" width="120" height="132" style={{ position: "absolute", left: "50%", top: "0", marginLeft: "-60px", display: "block", transform: "scaleY(-1)", opacity: ".22" }}>
                        <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#8A6A3C" />
                        <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#6FBF8E" />
                        <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#6FBF8E" />
                        <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#6FBF8E" />
                        <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#6FBF8E" />
                        <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#6FBF8E" />
                        <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#6FBF8E" />
                        <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#6FBF8E" />
                      </svg>
                      {" "}
                    </div>
                    {" "}
                    <div style={{ position: "absolute", left: "0", right: "0", top: "129px", height: "1px", background: "rgba(244,238,220,.45)" }} />
                    {" "}
                    <svg viewBox="0 0 120 132" width="120" height="132" style={{ position: "absolute", left: "50%", top: "-2px", marginLeft: "-60px", display: "block" }}>
                      <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#6B4F2A" />
                      <path d="M57 82 H63 M57 98 H64 M56 114 H65" stroke="#3E2D16" strokeWidth="1.5" strokeLinecap="round" fill="none" />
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
                    </svg>
                    {" "}
                  </div>
                  {" "}
                  <div style={{ position: "relative", padding: "6px 20px 20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                    {" "}
                    <DcLink href="Tumbuh.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#F6F0DF", color: "#0A2418", fontSize: "17px", fontWeight: "800", textDecoration: "none" }}>
                      {"Lanjutkan hari ini"}
                    </DcLink>
                    {" "}
                    <div style={{ textAlign: "center", fontSize: "15px", lineHeight: "1.4", color: "#9FC9B2" }}>
                      {"Malam ini: Ide Mengalir Deras."}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </section>
                {" "}
                <div style={{ flex: "0 0 330px", position: "relative", borderRadius: "32px", overflow: "hidden", display: "flex", flexDirection: "column", textDecoration: "none", color: "#FFFFFF", background: "#8C6A1E" }}>
                  {" "}
                  <span style={{ display: "block", padding: "28px 24px 0" }}>
                    <span style={{ display: "block", fontSize: "15px", fontWeight: "700", opacity: ".85" }}>
                      {"Program Premium, 140 hari"}
                    </span>
                    <span style={{ display: "block", marginTop: "10px", fontSize: "32px", lineHeight: "1.1", fontWeight: "700", letterSpacing: "-.025em" }}>
                      {"Futuhat Rezeki Premium"}
                    </span>
                    <span style={{ display: "block", marginTop: "10px", fontSize: "16px", lineHeight: "1.5", opacity: ".92" }}>
                      {"Tenang soal rezeki, dimulai dari takwa."}
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "block", flex: "1", minHeight: "12px" }} />
                  {" "}
                  <svg aria-hidden="true" viewBox="0 0 350 176" width="100%" style={{ display: "block", flex: "none" }}>
                    <rect width="350" height="176" fill="#8C6A1E" />
                    <circle cx="262" cy="140" r="46" fill="#F3DFA2" />
                    <rect y="140" width="350" height="36" fill="#6B4F12" />
                    <g transform="translate(211 28) scale(.85)">
                      <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#0A2418" />
                      <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#0A2418" />
                      <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#0A2418" />
                      <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#0A2418" />
                      <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#0A2418" />
                      <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#0A2418" />
                      <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#0A2418" />
                      <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#0A2418" />
                    </g>
                  </svg>
                  {" "}
                  <span style={{ display: "block", padding: "0 20px 20px", background: "#6B4F12" }}>
                    <DcLink href="ProgramPremium.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#F6F0DF", color: "#0A2418", fontSize: "17px", fontWeight: "800", textDecoration: "none" }}>
                      {"Lihat program"}
                    </DcLink>
                  </span>
                  {" "}
                </div>
                {" "}
                <div style={{ flex: "0 0 330px", position: "relative", borderRadius: "32px", overflow: "hidden", display: "flex", flexDirection: "column", textDecoration: "none", color: "#FFFFFF", background: "#8E5068" }}>
                  {" "}
                  <span style={{ display: "block", padding: "28px 24px 0" }}>
                    <span style={{ display: "block", fontSize: "15px", fontWeight: "700", opacity: ".85" }}>
                      {"Program Reguler, 49 hari"}
                    </span>
                    <span style={{ display: "block", marginTop: "10px", fontSize: "32px", lineHeight: "1.1", fontWeight: "700", letterSpacing: "-.025em" }}>
                      {"Introvert Content Creator"}
                    </span>
                    <span style={{ display: "block", marginTop: "10px", fontSize: "16px", lineHeight: "1.5", opacity: ".92" }}>
                      {"Tetap jadi diri sendiri, dan berani tampil."}
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "block", flex: "1", minHeight: "12px" }} />
                  {" "}
                  <svg aria-hidden="true" viewBox="0 0 350 176" width="100%" style={{ display: "block", flex: "none" }}>
                    <rect width="350" height="176" fill="#8E5068" />
                    <circle cx="262" cy="84" r="44" fill="none" stroke="#F6DDE4" strokeWidth="8" />
                    <rect y="140" width="350" height="36" fill="#6E3B50" />
                    <path d="M262 116 L242 140 M262 116 V140 M262 116 L282 140" stroke="#2A1620" strokeWidth="4" strokeLinecap="round" fill="none" />
                    <rect x="244" y="54" width="36" height="64" rx="7" fill="#2A1620" />
                    <rect x="248" y="60" width="28" height="46" rx="3" fill="#F6DDE4" opacity=".28" />
                    <circle cx="262" cy="111" r="2.5" fill="#F6DDE4" />
                  </svg>
                  {" "}
                  <span style={{ display: "block", padding: "0 20px 20px", background: "#6E3B50" }}>
                    <DcLink href="Program.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#F6F0DF", color: "#0A2418", fontSize: "17px", fontWeight: "800", textDecoration: "none" }}>
                      {"Lihat program"}
                    </DcLink>
                  </span>
                  {" "}
                </div>
                {" "}
                <div style={{ flex: "0 0 330px", position: "relative", borderRadius: "32px", overflow: "hidden", display: "flex", flexDirection: "column", textDecoration: "none", color: "#FFFFFF", background: "#5F5196" }}>
                  {" "}
                  <span style={{ display: "block", padding: "28px 24px 0" }}>
                    <span style={{ display: "block", fontSize: "15px", fontWeight: "700", opacity: ".85" }}>
                      {"Program Reguler, 49 hari"}
                    </span>
                    <span style={{ display: "block", marginTop: "10px", fontSize: "32px", lineHeight: "1.1", fontWeight: "700", letterSpacing: "-.025em" }}>
                      {"Introvert Public Speaker"}
                    </span>
                    <span style={{ display: "block", marginTop: "10px", fontSize: "16px", lineHeight: "1.5", opacity: ".92" }}>
                      {"Tenang saat semua mata tertuju pada Anda."}
                    </span>
                  </span>
                  {" "}
                  <span style={{ display: "block", flex: "1", minHeight: "12px" }} />
                  {" "}
                  <svg aria-hidden="true" viewBox="0 0 350 176" width="100%" style={{ display: "block", flex: "none" }}>
                    <rect width="350" height="176" fill="#5F5196" />
                    <circle cx="262" cy="78" r="52" fill="#D9D2F0" opacity=".22" />
                    <rect y="140" width="350" height="36" fill="#453A7A" />
                    <path d="M262 87 V138 M244 140 H280" stroke="#1F1840" strokeWidth="4" strokeLinecap="round" fill="none" />
                    <path d="M243 68 a19 19 0 0 0 38 0" stroke="#1F1840" strokeWidth="4" strokeLinecap="round" fill="none" />
                    <rect x="251" y="40" width="22" height="42" rx="11" fill="#1F1840" />
                  </svg>
                  {" "}
                  <span style={{ display: "block", padding: "0 20px 20px", background: "#453A7A" }}>
                    <DcLink href="DaftarProgram.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#F6F0DF", color: "#0A2418", fontSize: "17px", fontWeight: "800", textDecoration: "none" }}>
                      {"Lihat program"}
                    </DcLink>
                  </span>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", justifyContent: "center", gap: "2px", marginTop: "4px" }}>
              {(__v.titik || []).map((d, $index) => (
                <React.Fragment key={$index}>
                  <button aria-label={d?.label} onClick={d?.pilih} style={{ width: "32px", height: "44px", border: "0", background: "none", padding: "0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={d?.g} />
                  </button>
                </React.Fragment>
              ))}
            </div>
            {" "}
            <h2 style={{ margin: "30px 0 0", fontSize: "28px", lineHeight: "1.18", fontWeight: "700", letterSpacing: "-.015em", textAlign: "center" }}>
              <span style={{ display: "block" }}>
                {"Apa yang selama ini"}
              </span>
              <span style={{ display: "block", color: "#A84A38" }}>
                {"menghambat"}
              </span>
              <span style={{ display: "block" }}>
                {"langkah maju Anda?"}
              </span>
            </h2>
            {" "}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px", marginTop: "22px" }}>
              <DcLink href="Audio.dc.html" style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "64px", padding: "12px 12px 12px 16px", boxSizing: "border-box", borderRadius: "18px", background: "#E9E5F4", color: "#13261E", fontWeight: "700", fontSize: "15px", lineHeight: "1.25", textDecoration: "none" }}>
                <span style={{ flex: "1", minWidth: "0" }}>
                  {"Minder"}
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#5D4E96" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </DcLink>
              <DcLink href="Audio.dc.html" style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "64px", padding: "12px 12px 12px 16px", boxSizing: "border-box", borderRadius: "18px", background: "#DCEEEE", color: "#13261E", fontWeight: "700", fontSize: "15px", lineHeight: "1.25", textDecoration: "none" }}>
                <span style={{ flex: "1", minWidth: "0" }}>
                  {"Grogi"}
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#1F6E70" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </DcLink>
              <DcLink href="Audio.dc.html" style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "64px", padding: "12px 12px 12px 16px", boxSizing: "border-box", borderRadius: "18px", background: "#F1E2EE", color: "#13261E", fontWeight: "700", fontSize: "15px", lineHeight: "1.25", textDecoration: "none" }}>
                <span style={{ flex: "1", minWidth: "0" }}>
                  {"Suka menunda"}
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#7B4570" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </DcLink>
              <DcLink href="Audio.dc.html" style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "64px", padding: "12px 12px 12px 16px", boxSizing: "border-box", borderRadius: "18px", background: "#EFE5DA", color: "#13261E", fontWeight: "700", fontSize: "15px", lineHeight: "1.25", textDecoration: "none" }}>
                <span style={{ flex: "1", minWidth: "0" }}>
                  {"Mudah menyerah"}
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#6F4A2C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </DcLink>
              <DcLink href="Audio.dc.html" style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "64px", padding: "12px 12px 12px 16px", boxSizing: "border-box", borderRadius: "18px", background: "#F6E1DD", color: "#13261E", fontWeight: "700", fontSize: "15px", lineHeight: "1.25", textDecoration: "none" }}>
                <span style={{ flex: "1", minWidth: "0" }}>
                  {"Takut dikomentari orang"}
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#9A4638" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </DcLink>
              <DcLink href="Audio.dc.html" style={{ display: "flex", alignItems: "center", gap: "8px", minHeight: "64px", padding: "12px 12px 12px 16px", boxSizing: "border-box", borderRadius: "18px", background: "#DFE7F5", color: "#13261E", fontWeight: "700", fontSize: "15px", lineHeight: "1.25", textDecoration: "none" }}>
                <span style={{ flex: "1", minWidth: "0" }}>
                  {"Susah bangun Subuh"}
                </span>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#3A5A99" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </DcLink>
            </div>
            {" "}
            <section aria-label="Transformasi diri" style={{ margin: "30px -8px 0", borderRadius: "32px", overflow: "hidden", background: "#F7EFD9", color: "#13261E" }}>
              {" "}
              <svg role="img" aria-label="Dari benih, bertunas, sampai menjadi pohon kurma" viewBox="0 0 366 132" width="100%" style={{ display: "block" }}>
                <rect width="366" height="132" fill="#F7EFD9" />
                <circle cx="290" cy="66" r="36" fill="#F6D98A" />
                <ellipse cx="183" cy="152" rx="262" ry="50" fill="#E6D8AE" />
                <path d="M74 92 Q118 58 160 82" fill="none" stroke="#B8862B" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
                <path d="M192 78 Q226 44 256 58" fill="none" stroke="#B8862B" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />
                <ellipse cx="60" cy="100" rx="6" ry="8" fill="#8A6A3C" />
                <path d="M176 102 V82" stroke="#2F8A5E" strokeWidth="3" strokeLinecap="round" fill="none" />
                <path d="M176 88 Q164 86 160 73 Q173 76 176 88 Z" fill="#44A477" />
                <path d="M176 88 Q188 86 192 73 Q179 76 176 88 Z" fill="#44A477" />
                <g transform="translate(248 11.6) scale(.7)">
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
              </svg>
              {" "}
              <div style={{ padding: "8px 22px 28px" }}>
                {" "}
                <div style={{ fontSize: "15px", fontWeight: "700", color: "#8A6412" }}>
                  {"Transformasi diri"}
                </div>
                {" "}
                <h2 style={{ margin: "8px 0 0", fontSize: "30px", lineHeight: "1.12", fontWeight: "800", letterSpacing: "-.025em" }}>
                  {"Bayangkan diri Anda, 66 hari lagi."}
                </h2>
                {" "}
                <p style={{ margin: "10px 0 0", color: "#6B5A33", fontSize: "17px" }}>
                  {"Orangnya tetap Anda. Langkahnya yang baru."}
                </p>
                {" "}
                <div style={{ marginTop: "20px" }}>
                  {" "}
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 20px minmax(0, 1.25fr)", columnGap: "12px", paddingBottom: "8px" }}>
                    <div style={{ fontSize: "13px", fontWeight: "700", color: "#8C7B55" }}>
                      {"Dulu"}
                    </div>
                    <span />
                    <div style={{ fontSize: "13px", fontWeight: "700", color: "#0B6E49" }}>
                      {"Jadi"}
                    </div>
                  </div>
                  {" "}
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 20px minmax(0, 1.25fr)", columnGap: "12px", alignItems: "center", minHeight: "54px", borderTop: "1px solid #E5D9B6" }}>
                    <span style={{ color: "#8C7B55", fontWeight: "600", fontSize: "16px", textDecoration: "line-through", textDecorationColor: "#C9B88A" }}>
                      {"Minder"}
                    </span>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#B8862B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                    <span style={{ color: "#0B6E49", fontWeight: "800", fontSize: "18px", letterSpacing: "-.01em" }}>
                      {"Berani tampil"}
                    </span>
                  </div>
                  {" "}
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 20px minmax(0, 1.25fr)", columnGap: "12px", alignItems: "center", minHeight: "54px", borderTop: "1px solid #E5D9B6" }}>
                    <span style={{ color: "#8C7B55", fontWeight: "600", fontSize: "16px", textDecoration: "line-through", textDecorationColor: "#C9B88A" }}>
                      {"Suka menunda"}
                    </span>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#B8862B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                    <span style={{ color: "#0B6E49", fontWeight: "800", fontSize: "18px", letterSpacing: "-.01em" }}>
                      {"Langsung mulai"}
                    </span>
                  </div>
                  {" "}
                  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 20px minmax(0, 1.25fr)", columnGap: "12px", alignItems: "center", minHeight: "54px", borderTop: "1px solid #E5D9B6" }}>
                    <span style={{ color: "#8C7B55", fontWeight: "600", fontSize: "16px", textDecoration: "line-through", textDecorationColor: "#C9B88A" }}>
                      {"Mudah menyerah"}
                    </span>
                    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#B8862B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                    <span style={{ color: "#0B6E49", fontWeight: "800", fontSize: "18px", letterSpacing: "-.01em" }}>
                      {"Tetap melangkah"}
                    </span>
                  </div>
                  {" "}
                </div>
                {" "}
                <h3 style={{ margin: "30px 0 12px", fontSize: "18px", fontWeight: "800" }}>
                  {"Ilmu jadi aksi, aksi jadi akhlak"}
                </h3>
                {" "}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px" }}>
                  {" "}
                  <div>
                    <svg aria-hidden="true" viewBox="0 0 110 100" width="100%" style={{ display: "block", borderRadius: "18px" }}>
                      <rect width="110" height="100" fill="#FFF9E6" />
                      <circle cx="55" cy="72" r="22" fill="#EDB93B" />
                      <rect y="72" width="110" height="28" fill="#2F8A5E" />
                    </svg>
                    <div style={{ marginTop: "10px", color: "#6B5A33", fontSize: "13px", fontWeight: "700" }}>
                      {"Pagi"}
                    </div>
                    <div style={{ fontWeight: "800", fontSize: "18px", lineHeight: "1.2", color: "#13261E" }}>
                      {"Ilmu"}
                    </div>
                    <div style={{ color: "#6B5A33", fontSize: "14px" }}>
                      {"dari kelas"}
                    </div>
                  </div>
                  {" "}
                  <div>
                    <svg aria-hidden="true" viewBox="0 0 110 100" width="100%" style={{ display: "block", borderRadius: "18px" }}>
                      <rect width="110" height="100" fill="#CFE6F2" />
                      <circle cx="55" cy="38" r="18" fill="#F3C969" />
                      <rect y="72" width="110" height="28" fill="#2F8A5E" />
                    </svg>
                    <div style={{ marginTop: "10px", color: "#6B5A33", fontSize: "13px", fontWeight: "700" }}>
                      {"Siang"}
                    </div>
                    <div style={{ fontWeight: "800", fontSize: "18px", lineHeight: "1.2", color: "#13261E" }}>
                      {"Aksi"}
                    </div>
                    <div style={{ color: "#6B5A33", fontSize: "14px" }}>
                      {"satu langkah"}
                    </div>
                  </div>
                  {" "}
                  <div>
                    <svg aria-hidden="true" viewBox="0 0 110 100" width="100%" style={{ display: "block", borderRadius: "18px" }}>
                      <rect width="110" height="100" fill="#22406E" />
                      <circle cx="55" cy="38" r="16" fill="#F2E6C6" />
                      <circle cx="62" cy="33" r="14" fill="#22406E" />
                      <circle cx="22" cy="22" r="1.6" fill="#F2E6C6" />
                      <circle cx="88" cy="52" r="1.4" fill="#F2E6C6" />
                      <circle cx="30" cy="56" r="1.3" fill="#F2E6C6" />
                      <rect y="72" width="110" height="28" fill="#1F5E45" />
                    </svg>
                    <div style={{ marginTop: "10px", color: "#6B5A33", fontSize: "13px", fontWeight: "700" }}>
                      {"Malam"}
                    </div>
                    <div style={{ fontWeight: "800", fontSize: "18px", lineHeight: "1.2", color: "#13261E" }}>
                      {"Mental"}
                    </div>
                    <div style={{ color: "#6B5A33", fontSize: "14px" }}>
                      {"lewat audio"}
                    </div>
                  </div>
                  {" "}
                </div>
                {" "}
                <p style={{ margin: "24px 0 0", color: "#13261E", fontSize: "20px", lineHeight: "1.3", fontWeight: "800", letterSpacing: "-.015em", textWrap: "balance" }}>
                  {"Sedikit demi sedikit, sampai langkah baru itu "}
                  <span style={{ color: "#0B6E49" }}>
                    {"menjadi diri Anda."}
                  </span>
                </p>
                {" "}
              </div>
              {" "}
            </section>
            {" "}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", margin: "40px 0 8px" }}>
              <h2 style={{ margin: "0", fontSize: "18px", fontWeight: "800" }}>
                {"Program"}
              </h2>
              <DcLink href="DaftarProgram.dc.html" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "800", fontSize: "15px", textDecoration: "none" }}>
                {"Lihat semua"}
              </DcLink>
            </div>
            {" "}
            <div style={{ display: "flex", gap: "12px", overflowX: "auto", margin: "0 -20px", padding: "0 20px 4px", scrollbarWidth: "none" }}>
              {" "}
              <DcLink href="ProgramPremium.dc.html" style={{ flex: "none", display: "block", position: "relative", width: "216px", height: "138px", borderRadius: "22px", overflow: "hidden", textDecoration: "none", color: "#FFFFFF", background: "#8C6A1E" }}>
                <svg aria-hidden="true" viewBox="0 0 350 176" preserveAspectRatio="xMaxYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", display: "block" }}>
                  <rect width="350" height="176" fill="#8C6A1E" />
                  <circle cx="262" cy="140" r="46" fill="#F3DFA2" />
                  <rect y="140" width="350" height="36" fill="#6B4F12" />
                  <g transform="translate(211 28) scale(.85)">
                    <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#0A2418" />
                    <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#0A2418" />
                    <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#0A2418" />
                    <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#0A2418" />
                    <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#0A2418" />
                    <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#0A2418" />
                    <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#0A2418" />
                    <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#0A2418" />
                  </g>
                </svg>
                <span style={{ position: "absolute", left: "16px", right: "92px", bottom: "14px", fontSize: "17px", fontWeight: "800", lineHeight: "1.2" }}>
                  {"Futuhat Rezeki Premium"}
                </span>
              </DcLink>
              {" "}
              <DcLink href="Program.dc.html" style={{ flex: "none", display: "block", position: "relative", width: "216px", height: "138px", borderRadius: "22px", overflow: "hidden", textDecoration: "none", color: "#FFFFFF", background: "#8E5068" }}>
                <svg aria-hidden="true" viewBox="0 0 350 176" preserveAspectRatio="xMaxYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", display: "block" }}>
                  <rect width="350" height="176" fill="#8E5068" />
                  <circle cx="262" cy="84" r="44" fill="none" stroke="#F6DDE4" strokeWidth="8" />
                  <rect y="140" width="350" height="36" fill="#6E3B50" />
                  <path d="M262 116 L242 140 M262 116 V140 M262 116 L282 140" stroke="#2A1620" strokeWidth="4" strokeLinecap="round" fill="none" />
                  <rect x="244" y="54" width="36" height="64" rx="7" fill="#2A1620" />
                  <rect x="248" y="60" width="28" height="46" rx="3" fill="#F6DDE4" opacity=".28" />
                  <circle cx="262" cy="111" r="2.5" fill="#F6DDE4" />
                </svg>
                <span style={{ position: "absolute", left: "16px", right: "92px", bottom: "14px", fontSize: "17px", fontWeight: "800", lineHeight: "1.2" }}>
                  {"Introvert Content Creator"}
                </span>
              </DcLink>
              {" "}
              <DcLink href="DaftarProgram.dc.html" style={{ flex: "none", display: "block", position: "relative", width: "216px", height: "138px", borderRadius: "22px", overflow: "hidden", textDecoration: "none", color: "#FFFFFF", background: "#5F5196" }}>
                <svg aria-hidden="true" viewBox="0 0 350 176" preserveAspectRatio="xMaxYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", display: "block" }}>
                  <rect width="350" height="176" fill="#5F5196" />
                  <circle cx="262" cy="78" r="52" fill="#D9D2F0" opacity=".22" />
                  <rect y="140" width="350" height="36" fill="#453A7A" />
                  <path d="M262 87 V138 M244 140 H280" stroke="#1F1840" strokeWidth="4" strokeLinecap="round" fill="none" />
                  <path d="M243 68 a19 19 0 0 0 38 0" stroke="#1F1840" strokeWidth="4" strokeLinecap="round" fill="none" />
                  <rect x="251" y="40" width="22" height="42" rx="11" fill="#1F1840" />
                </svg>
                <span style={{ position: "absolute", left: "16px", right: "92px", bottom: "14px", fontSize: "17px", fontWeight: "800", lineHeight: "1.2" }}>
                  {"Introvert Public Speaker"}
                </span>
              </DcLink>
              {" "}
            </div>
            {" "}
            <h2 style={{ margin: "40px 0 12px", fontSize: "18px", fontWeight: "800" }}>
              {"Mulai perbaiki ibadah dulu, "}
              <span style={{ color: "#0B6E49" }}>
                {"gratis"}
              </span>
            </h2>
            {" "}
            <div style={{ display: "flex", gap: "14px" }}>
              {" "}
              <DcLink href="Audio.dc.html" style={{ flex: "1", minWidth: "0", textDecoration: "none", color: "#13261E" }}>
                <svg aria-hidden="true" viewBox="0 0 168 132" width="100%" style={{ display: "block", borderRadius: "20px" }}>
                  <rect width="168" height="132" fill="#3E5E99" />
                  <path d="M50 132 V72 a34 34 0 0 1 68 0 V132 Z" fill="#F2E6C6" />
                  <path d="M63 132 V76 a21 21 0 0 1 42 0 V132 Z" fill="#2B4A7A" />
                  <circle cx="84" cy="24" r="3" fill="#F2E6C6" />
                </svg>
                <span style={{ display: "block", marginTop: "10px", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Sholat Terasa Ringan"}
                </span>
                <span style={{ display: "block", color: "#4E6158", fontSize: "15px" }}>
                  {"25 menit"}
                </span>
              </DcLink>
              {" "}
              <DcLink href="Audio.dc.html" style={{ flex: "1", minWidth: "0", textDecoration: "none", color: "#13261E" }}>
                <svg aria-hidden="true" viewBox="0 0 168 132" width="100%" style={{ display: "block", borderRadius: "20px" }}>
                  <rect width="168" height="132" fill="#22406E" />
                  <circle cx="34" cy="28" r="2" fill="#F2E6C6" />
                  <circle cx="132" cy="22" r="2.5" fill="#F2E6C6" />
                  <circle cx="104" cy="44" r="1.5" fill="#F2E6C6" />
                  <circle cx="84" cy="102" r="30" fill="#F3C969" />
                  <rect y="102" width="168" height="30" fill="#162C4F" />
                </svg>
                <span style={{ display: "block", marginTop: "10px", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Sigap Bangun Subuh"}
                </span>
                <span style={{ display: "block", color: "#4E6158", fontSize: "15px" }}>
                  {"30 menit"}
                </span>
              </DcLink>
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", margin: "40px 0 8px" }}>
              <h2 style={{ margin: "0", fontSize: "18px", fontWeight: "800" }}>
                {"Audio terbaru"}
              </h2>
              <DcLink href="Audio.dc.html" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "800", fontSize: "15px", textDecoration: "none" }}>
                {"Lihat semua"}
              </DcLink>
            </div>
            {" "}
            <div style={{ display: "flex", gap: "12px", overflowX: "auto", margin: "0 -20px", padding: "0 20px 4px", scrollbarWidth: "none" }}>
              {" "}
              <DcLink href="Audio.dc.html" style={{ flex: "none", width: "140px", textDecoration: "none", color: "#13261E" }}>
                <svg aria-hidden="true" viewBox="0 0 140 140" width="140" height="140" style={{ display: "block", flex: "none", borderRadius: "20px" }}>
                  <rect width="140" height="140" fill="#B4637A" />
                  <circle cx="0" cy="140" r="50" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                  <circle cx="0" cy="140" r="86" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                  <circle cx="0" cy="140" r="122" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                  <circle cx="104" cy="36" r="9" fill="#FFFFFF" fillOpacity=".85" />
                </svg>
                <span style={{ display: "block", marginTop: "10px", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Ide Mengalir Deras"}
                </span>
                <span style={{ display: "block", color: "#4E6158", fontSize: "14px" }}>
                  {"Kreatif dan Menulis"}
                </span>
              </DcLink>
              {" "}
              <DcLink href="Audio.dc.html" style={{ flex: "none", width: "140px", textDecoration: "none", color: "#13261E" }}>
                <svg aria-hidden="true" viewBox="0 0 140 140" width="140" height="140" style={{ display: "block", flex: "none", borderRadius: "20px" }}>
                  <rect width="140" height="140" fill="#349092" />
                  <circle cx="0" cy="140" r="50" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                  <circle cx="0" cy="140" r="86" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                  <circle cx="0" cy="140" r="122" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                  <circle cx="104" cy="36" r="9" fill="#FFFFFF" fillOpacity=".85" />
                </svg>
                <span style={{ display: "block", marginTop: "10px", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Kepala Tetap Dingin"}
                </span>
                <span style={{ display: "block", color: "#4E6158", fontSize: "14px" }}>
                  {"Tenang di Bawah Tekanan"}
                </span>
              </DcLink>
              {" "}
              <DcLink href="Audio.dc.html" style={{ flex: "none", width: "140px", textDecoration: "none", color: "#13261E" }}>
                <svg aria-hidden="true" viewBox="0 0 140 140" width="140" height="140" style={{ display: "block", flex: "none", borderRadius: "20px" }}>
                  <rect width="140" height="140" fill="#BF6050" />
                  <circle cx="0" cy="140" r="50" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                  <circle cx="0" cy="140" r="86" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                  <circle cx="0" cy="140" r="122" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                  <circle cx="104" cy="36" r="9" fill="#FFFFFF" fillOpacity=".85" />
                </svg>
                <span style={{ display: "block", marginTop: "10px", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Hadir dengan Wibawa"}
                </span>
                <span style={{ display: "block", color: "#4E6158", fontSize: "14px" }}>
                  {"Percaya Diri"}
                </span>
              </DcLink>
              {" "}
              <DcLink href="Audio.dc.html" style={{ flex: "none", width: "140px", textDecoration: "none", color: "#13261E" }}>
                <svg aria-hidden="true" viewBox="0 0 140 140" width="140" height="140" style={{ display: "block", flex: "none", borderRadius: "20px" }}>
                  <rect width="140" height="140" fill="#4B8B56" />
                  <circle cx="0" cy="140" r="50" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                  <circle cx="0" cy="140" r="86" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                  <circle cx="0" cy="140" r="122" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                  <circle cx="104" cy="36" r="9" fill="#FFFFFF" fillOpacity=".85" />
                </svg>
                <span style={{ display: "block", marginTop: "10px", fontWeight: "800", lineHeight: "1.3" }}>
                  {"Rendah Hati Tanpa Minder"}
                </span>
                <span style={{ display: "block", color: "#4E6158", fontSize: "14px" }}>
                  {"Akhlak Mulia"}
                </span>
              </DcLink>
              {" "}
            </div>
            {" "}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", margin: "40px 0 8px" }}>
              <h2 style={{ margin: "0", fontSize: "18px", fontWeight: "800" }}>
                {"Audio populer"}
              </h2>
              <DcLink href="Audio.dc.html" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "800", fontSize: "15px", textDecoration: "none" }}>
                {"Lihat semua"}
              </DcLink>
            </div>
            {" "}
            <ol style={{ listStyle: "none", margin: "0", padding: "0" }}>
              {" "}
              <li style={{ borderBottom: "1px solid #D5DED6" }}>
                <DcLink href="Audio.dc.html" style={{ display: "flex", alignItems: "center", gap: "14px", minHeight: "76px", color: "#13261E", textDecoration: "none" }}>
                  <span style={{ flex: "none", width: "20px", fontSize: "22px", fontWeight: "800", color: "#8FA89A", textAlign: "center" }}>
                    {"1"}
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 140 140" width="52" height="52" style={{ display: "block", flex: "none", borderRadius: "14px" }}>
                    <rect width="140" height="140" fill="#4A6FB5" />
                    <circle cx="0" cy="140" r="50" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                    <circle cx="0" cy="140" r="86" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                    <circle cx="0" cy="140" r="122" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                    <circle cx="104" cy="36" r="9" fill="#FFFFFF" fillOpacity=".85" />
                  </svg>
                  <span style={{ flex: "1", minWidth: "0" }}>
                    <span style={{ display: "block", fontWeight: "700" }}>
                      {"Sigap Bangun Subuh"}
                    </span>
                    <span style={{ display: "block", color: "#4E6158", fontSize: "15px" }}>
                      {"Ibadah, gratis"}
                    </span>
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none", color: "#4E6158" }}>
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </DcLink>
              </li>
              {" "}
              <li style={{ borderBottom: "1px solid #D5DED6" }}>
                <DcLink href="Audio.dc.html" style={{ display: "flex", alignItems: "center", gap: "14px", minHeight: "76px", color: "#13261E", textDecoration: "none" }}>
                  <span style={{ flex: "none", width: "20px", fontSize: "22px", fontWeight: "800", color: "#8FA89A", textAlign: "center" }}>
                    {"2"}
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 140 140" width="52" height="52" style={{ display: "block", flex: "none", borderRadius: "14px" }}>
                    <rect width="140" height="140" fill="#808736" />
                    <circle cx="0" cy="140" r="50" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                    <circle cx="0" cy="140" r="86" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                    <circle cx="0" cy="140" r="122" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                    <circle cx="104" cy="36" r="9" fill="#FFFFFF" fillOpacity=".85" />
                  </svg>
                  <span style={{ flex: "1", minWidth: "0" }}>
                    <span style={{ display: "block", fontWeight: "700" }}>
                      {"Berani Hidup Tanpa Riba"}
                    </span>
                    <span style={{ display: "block", color: "#4E6158", fontSize: "15px" }}>
                      {"Mengelola Uang"}
                    </span>
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none", color: "#4E6158" }}>
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </DcLink>
              </li>
              {" "}
              <li style={{ borderBottom: "1px solid #D5DED6" }}>
                <DcLink href="Audio.dc.html" style={{ display: "flex", alignItems: "center", gap: "14px", minHeight: "76px", color: "#13261E", textDecoration: "none" }}>
                  <span style={{ flex: "none", width: "20px", fontSize: "22px", fontWeight: "800", color: "#8FA89A", textAlign: "center" }}>
                    {"3"}
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 140 140" width="52" height="52" style={{ display: "block", flex: "none", borderRadius: "14px" }}>
                    <rect width="140" height="140" fill="#7C6BB0" />
                    <circle cx="0" cy="140" r="50" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                    <circle cx="0" cy="140" r="86" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                    <circle cx="0" cy="140" r="122" fill="none" stroke="#FFFFFF" strokeOpacity=".22" strokeWidth="10" />
                    <circle cx="104" cy="36" r="9" fill="#FFFFFF" fillOpacity=".85" />
                  </svg>
                  <span style={{ flex: "1", minWidth: "0" }}>
                    <span style={{ display: "block", fontWeight: "700" }}>
                      {"Pede di Depan Kamera"}
                    </span>
                    <span style={{ display: "block", color: "#4E6158", fontSize: "15px" }}>
                      {"Berani Bicara dan Tampil"}
                    </span>
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none", color: "#4E6158" }}>
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </DcLink>
              </li>
              {" "}
            </ol>
            {" "}
            <section aria-label="Mitra Mashraf" style={{ margin: "44px -8px 0", borderRadius: "32px", overflow: "hidden", display: "flex", flexDirection: "column", color: "#F4EEDC", background: "#0A2A1E" }}>
              {" "}
              <div style={{ padding: "28px 24px 0" }}>
                <div style={{ fontSize: "15px", fontWeight: "700", color: "#9FC9B2" }}>
                  {"Mitra Mashraf"}
                </div>
                <h2 style={{ margin: "10px 0 0", fontSize: "30px", lineHeight: "1.12", fontWeight: "700", letterSpacing: "-.025em", color: "#F7F2E4" }}>
                  {"Mari tumbuh bersama."}
                </h2>
                <p style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: "1.5", color: "#C9DCD0" }}>
                  {"Ajak orang lain merasakan manfaatnya, sambil membuka peluang penghasilan tambahan untuk Anda."}
                </p>
              </div>
              {" "}
              <svg aria-hidden="true" viewBox="0 0 350 110" width="100%" style={{ display: "block", flex: "none" }}>
                <rect width="350" height="110" fill="#0A2A1E" />
                <circle cx="92" cy="86" r="34" fill="#F2E9D2" />
                <rect y="86" width="350" height="24" fill="#0F4A35" />
                <g transform="translate(173 26.6) scale(0.45)">
                  <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#6B4F2A" />
                  <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#4FA877" />
                  <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#4FA877" />
                  <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#6FBF8E" />
                  <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#6FBF8E" />
                  <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#8CCB9B" />
                  <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#8CCB9B" />
                  <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#A4D3AB" />
                </g>
                <g transform="translate(214 6.8) scale(0.6)">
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
                <g transform="translate(272 20) scale(0.5)">
                  <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#6B4F2A" />
                  <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#4FA877" />
                  <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#4FA877" />
                  <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#6FBF8E" />
                  <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#6FBF8E" />
                  <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#8CCB9B" />
                  <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#8CCB9B" />
                  <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#A4D3AB" />
                </g>
              </svg>
              {" "}
              <div style={{ padding: "0 20px 20px", background: "#0F4A35" }}>
                <DcLink href="Mitra.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#F6F0DF", color: "#0A2418", fontSize: "17px", fontWeight: "800", textDecoration: "none" }}>
                  {"Gabung Mitra Mashraf"}
                </DcLink>
              </div>
              {" "}
            </section>
            {" "}
            <h2 style={{ margin: "40px 0 14px", fontSize: "18px", fontWeight: "800" }}>
              {"Kata pendengar"}
            </h2>
            {" "}
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              {" "}
              <span style={{ flex: "none", fontSize: "44px", lineHeight: "1", fontWeight: "800", letterSpacing: "-.03em", color: "#0B6E49" }}>
                {"4,88"}
              </span>
              {" "}
              <span style={{ flex: "1", minWidth: "0" }}>
                <svg role="img" aria-label="Rata-rata 4,88 dari 5" viewBox="0 0 120 22" width="120" height="22" style={{ display: "block" }}>
                  <path transform="translate(0 0)" d="M11 1.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L11 16.4 5.1 19.5l1.2-6.5L1.5 8.4l6.6-.9z" fill="#C99A2E" />
                  <path transform="translate(24 0)" d="M11 1.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L11 16.4 5.1 19.5l1.2-6.5L1.5 8.4l6.6-.9z" fill="#C99A2E" />
                  <path transform="translate(48 0)" d="M11 1.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L11 16.4 5.1 19.5l1.2-6.5L1.5 8.4l6.6-.9z" fill="#C99A2E" />
                  <path transform="translate(72 0)" d="M11 1.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L11 16.4 5.1 19.5l1.2-6.5L1.5 8.4l6.6-.9z" fill="#C99A2E" />
                  <path transform="translate(96 0)" d="M11 1.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L11 16.4 5.1 19.5l1.2-6.5L1.5 8.4l6.6-.9z" fill="#C99A2E" />
                </svg>
                <span style={{ display: "block", marginTop: "4px", color: "#4E6158", fontSize: "14px" }}>
                  {"dari 1.347 ulasan pembeli Futuhat Rezeki"}
                </span>
              </span>
              {" "}
            </div>
            {" "}
            <figure style={{ margin: "20px 0 0" }}>
              <blockquote style={{ margin: "0", fontSize: "19px", lineHeight: "1.45", fontWeight: "700", letterSpacing: "-.01em" }}>
                {"“Setelah mendengarkan, saya bisa bangun pagi untuk sholat Subuh, yang biasanya mau sholat Subuh susah banget.”"}
              </blockquote>
              <figcaption style={{ marginTop: "8px", color: "#4E6158", fontSize: "15px" }}>
                {"Yoni A."}
              </figcaption>
            </figure>
            {" "}
            <figure style={{ margin: "20px 0 0", paddingTop: "20px", borderTop: "1px solid #D5DED6" }}>
              <blockquote style={{ margin: "0", fontSize: "19px", lineHeight: "1.45", fontWeight: "700", letterSpacing: "-.01em" }}>
                {"“Semua beban pikiran yang mengganjal alhamdulillah sudah lenyap, jadi lebih tenang.”"}
              </blockquote>
              <figcaption style={{ marginTop: "8px", color: "#4E6158", fontSize: "15px" }}>
                {"Azizah P."}
              </figcaption>
            </figure>
            {" "}
            <footer style={{ marginTop: "44px", paddingTop: "24px", borderTop: "1px solid #D5DED6" }}>
              {" "}
              <div style={{ fontSize: "20px", fontWeight: "800", letterSpacing: "-.02em", color: "#0B6E49" }}>
                {"Mashraf"}
              </div>
              {" "}
              <p style={{ margin: "4px 0 0", color: "#4E6158", fontSize: "15px" }}>
                {"Ilmu jadi aksi, aksi jadi akhlak."}
              </p>
              {" "}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", columnGap: "16px", marginTop: "14px" }}>
                <DcLink href="TentangMashraf.dc.html" style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#13261E", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>
                  {"Tentang Mashraf"}
                </DcLink>
                <DcLink href="Bantuan.dc.html" style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#13261E", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>
                  {"Bantuan"}
                </DcLink>
                <DcLink href="Mitra.dc.html" style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#13261E", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>
                  {"Mitra Mashraf"}
                </DcLink>
                <a href="https://www.tiktok.com/@mashraf.id" target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#13261E", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>
                  {"TikTok @mashraf.id"}
                </a>
                <DcLink href="SyaratKetentuan.dc.html" style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#13261E", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>
                  {"Syarat dan Ketentuan"}
                </DcLink>
                <DcLink href="KebijakanPrivasi.dc.html" style={{ display: "flex", alignItems: "center", minHeight: "44px", color: "#13261E", fontWeight: "600", fontSize: "15px", textDecoration: "none" }}>
                  {"Kebijakan Privasi"}
                </DcLink>
              </div>
              {" "}
              <p style={{ margin: "14px 0 0", color: "#4E6158", fontSize: "13px" }}>
                {"© 2026 Mashraf"}
              </p>
              {" "}
            </footer>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "120px", zIndex: "19", pointerEvents: "none", background: "linear-gradient(to top,#F2F5F0 30%,transparent)" }} />
        <div style={{ position: "absolute", left: "12px", right: "10px", bottom: "26px", display: "flex", gap: "8px", alignItems: "center", zIndex: "20" }}>
          <nav aria-label="Menu utama" style={{ flex: "1", minWidth: "0", display: "flex", padding: "5px", borderRadius: "999px", background: "rgba(252,252,250,.94)", border: "1px solid rgba(20,24,22,.08)", boxShadow: "0 10px 30px rgba(17,20,19,.10), 0 1px 2px rgba(17,20,19,.06)" }}>
            <DcLink href="Main.dc.html" aria-current="page" style={{ flex: "1 1 0", minWidth: "0", minHeight: "56px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3px", padding: "4px", borderRadius: "999px", textDecoration: "none", background: "rgba(15,134,89,.10)", color: "#0B6E49" }}>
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
          <DcLink href="Tumbuh.dc.html" className="tumbuh" style={{ position: "relative", flex: "none", alignSelf: "center", width: "74px", height: "74px", borderRadius: "50%", overflow: "hidden", background: "#0A2A1E", color: "#FFFFFF", textDecoration: "none", boxShadow: "0 0 0 1.5px rgba(227,193,122,.6),0 8px 18px rgba(6,20,15,.28)" }}>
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
