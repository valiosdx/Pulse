// Generated from the design artboard Kelas.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Kelas.css';

export default class Kelas extends DCLogic {
  state = { i: 3, main: false, t: 0 };
  componentWillUnmount() { clearInterval(this.iv); }
  putar() {
    if (this.state.main) { clearInterval(this.iv); this.setState({ main: false }); return; }
    this.setState({ main: true });
    clearInterval(this.iv);
    this.iv = setInterval(() => this.setState(st => ({ t: st.t >= 100 ? 0 : st.t + 0.5 })), 200);
  }
  renderVals() {
    const V = [["Kenapa introvert bisa FYP", 4], ["Mulai dari HP saja", 6], ["Ide ada di pertanyaan audiens", 5], ["Ide datang saat mulai bekerja", 4], ["Merekam tanpa naskah panjang", 6], ["Suara dan cahaya sederhana", 5], ["Memotong video di HP", 7], ["Judul yang membuat berhenti", 5], ["Jadwal posting yang ringan", 4], ["Membalas komentar dengan tenang", 5], ["Saat views sepi", 4], ["Rencana 30 hari ke depan", 6]], i = this.state.i, done = 3;
    const nb = (on, primary) => ({ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, minHeight: 52, borderRadius: 26, fontWeight: 800, fontSize: 16,
      border: primary ? 0 : '1px solid #C9D5CB', background: primary ? (on ? '#0B6E49' : '#C9D5CB') : '#FFFFFF', color: primary ? '#FFFFFF' : (on ? '#13261E' : '#9AA8A0') });
    const mn = this.state.main;
    return {
      main: mn, diam: !mn, vlabel: mn ? 'Jeda video' : 'Putar video', putar: () => this.putar(),
      vbar: { display: 'block', width: this.state.t + '%', height: '100%', background: '#A4D3AB', transition: 'width .2s linear' },
      gPutar: { position: 'relative', width: 68, height: 68, borderRadius: 34, border: 0, background: '#FFFFFF', color: '#0B6E49', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px rgba(0,0,0,.3)', opacity: mn ? 0.75 : 1, transform: mn ? 'scale(.82)' : 'none', transition: 'transform .2s, opacity .2s' },
      ke: i + 1, judul: V[i][0], durasi: V[i][1] + ':00', sudah: done,
      bar: { display: 'block', width: (done / 12 * 100) + '%', height: '100%', borderRadius: 3, background: '#0B6E49' },
      awal: i === 0, akhir: i === 11, gPrev: nb(i > 0, false), gNext: nb(i < 11, true),
      prev: () => this.setState({ i: Math.max(0, i - 1), t: 0 }), next: () => this.setState({ i: Math.min(11, i + 1), t: 0 }),
      daftar: V.map((v, k) => { const on = k === i, ok = k < done; return { n: ok ? '✓' : String(k + 1), t: v[0], d: v[1] + ' menit', w: on ? 800 : 600,
        pilih: () => this.setState({ i: k, t: 0 }),
        g: { display: 'flex', alignItems: 'center', gap: 14, width: '100%', minHeight: 64, padding: '8px 10px', margin: '0 -10px', border: 0, borderRadius: 14, background: on ? '#E2ECE3' : 'transparent', color: '#13261E', boxSizing: 'content-box' },
        nomor: { flex: 'none', width: 30, height: 30, borderRadius: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800,
          background: ok ? '#0B6E49' : (on ? '#FFFFFF' : '#E9EEE9'), color: ok ? '#FFFFFF' : '#13261E', border: on && !ok ? '2px solid #0B6E49' : 0, boxSizing: 'border-box' } }; })
    };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Kelas" title="Kelas" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ aspectRatio: "16/9", background: "#0E2A1F", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "radial-gradient(70% 90% at 30% 40%,rgba(164,211,171,.18),rgba(164,211,171,0) 70%)" }} />
            {__v.main ? (
              <>
                <svg aria-hidden="true" viewBox="0 0 390 220" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", display: "block" }}>
                  <rect width="390" height="220" fill="#12382A" />
                  <rect y="168" width="390" height="52" fill="#0E2A1F" />
                  <circle cx="128" cy="86" r="22" fill="#E3C17A" />
                  <path d="M92 170 C92 128 164 128 164 170 Z" fill="#A4D3AB" />
                  <rect x="236" y="70" width="40" height="70" rx="7" fill="#0A2418" stroke="#A4D3AB" strokeWidth="2" />
                  <path d="M256 140 L240 170 M256 140 V170 M256 140 L272 170" stroke="#A4D3AB" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="256" cy="66" r="6" fill="#E66A5A" className="kedip" />
                  <g fill="#A4D3AB">
                    <rect x="300" y="96" width="6" height="30" rx="3" className="kedip" />
                    <rect x="312" y="86" width="6" height="50" rx="3" className="kedip" style={{ animationDelay: ".3s" }} />
                    <rect x="324" y="100" width="6" height="22" rx="3" className="kedip" style={{ animationDelay: ".6s" }} />
                  </g>
                </svg>
              </>
            ) : null}
            <button onClick={__v.putar} aria-label={__v.vlabel} style={__v.gPutar}>
              {__v.diam ? (
                <>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" style={{ display: "block" }}>
                    <path d="M6 4.6v14.8a1 1 0 0 0 1.52.85l12.2-7.4a1 1 0 0 0 0-1.7L7.52 3.75A1 1 0 0 0 6 4.6z" fill="currentColor" />
                  </svg>
                </>
              ) : null}
              {__v.main ? (
                <>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="28" height="28" style={{ display: "block" }}>
                    <path d="M7 4h2.5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM14.5 4H17a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-2.5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" fill="currentColor" />
                  </svg>
                </>
              ) : null}
            </button>
            <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "4px", background: "rgba(255,255,255,.18)" }}>
              <span style={__v.vbar} />
            </span>
            <span style={{ position: "absolute", right: "12px", bottom: "12px", color: "#E8EEF5", fontSize: "14px", fontWeight: "700" }}>
              {__v.durasi}
            </span>
            <DcLink href="IsiProgram.dc.html" aria-label="Kembali ke program" style={{ position: "absolute", left: "8px", top: "8px", width: "44px", height: "44px", borderRadius: "22px", background: "rgba(0,0,0,.35)", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
            </DcLink>
          </div>
          <div style={{ padding: "18px 20px 40px" }}>
            <div style={{ fontSize: "14px", fontWeight: "700", color: "#4E6158" }}>
              {"Video "}{__v.ke}{" dari 12"}
            </div>
            <h1 style={{ margin: "4px 0 0", fontSize: "23px", lineHeight: "1.25", fontWeight: "800", letterSpacing: "-.015em" }}>
              {__v.judul}
            </h1>
            <div role="img" aria-label={`${__v.sudah ?? ''} dari 12 video ditonton`} style={{ marginTop: "14px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ flex: "1", height: "6px", borderRadius: "3px", background: "#D5DED6" }}>
                <span style={__v.bar} />
              </span>
              <span style={{ flex: "none", color: "#4E6158", fontSize: "13px", fontWeight: "700" }}>
                {__v.sudah}{"/12"}
              </span>
            </div>
            <div style={{ marginTop: "18px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
              <button onClick={__v.prev} disabled={__v.awal} style={__v.gPrev}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                  <path d="m15 18-6-6 6-6" />
                </svg>
                {"Sebelumnya"}
              </button>
              <button onClick={__v.next} disabled={__v.akhir} style={__v.gNext}>
                {"Berikutnya"}
                <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none", color: "currentColor" }}>
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
            <h2 style={{ margin: "30px 0 0px", fontSize: "18px", fontWeight: "800" }}>
              {"Semua video"}
            </h2>
            <ol style={{ listStyle: "none", margin: "8px 0 0", padding: "0" }}>
              {(__v.daftar || []).map((v, $index) => (
                <React.Fragment key={$index}>
                  <li>
                    <button onClick={v?.pilih} style={v?.g}>
                      <span style={v?.nomor}>
                        {v?.n}
                      </span>
                      <span style={{ flex: "1", minWidth: "0", textAlign: "left" }}>
                        <span style={{ display: "block", fontWeight: v?.w, lineHeight: "1.3" }}>
                          {v?.t}
                        </span>
                        <span style={{ display: "block", color: "#4E6158", fontSize: "14px" }}>
                          {v?.d}
                        </span>
                      </span>
                    </button>
                  </li>
                </React.Fragment>
              ))}
            </ol>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
