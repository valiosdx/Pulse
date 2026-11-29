// Hand-edited screen (owner decisions, November 2026). Based on the design
// artboard Pemutar.dc.html. tools/dc2react.py does not overwrite this file.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import { Navigate } from 'react-router-dom';
import DcLink from '../components/DcLink.jsx';
import './Pemutar.css';

export default class Pemutar extends DCLogic {
  // Auto-stop timer (Standar Mashraf): 15, 30 or 45 minutes. In the last
  // 30 seconds the volume goes down to 0, then the audio stops.
  static TIMER = [15, 30, 45];
  static FADE = 30;
  static LENGTH = 1200;

  state = { main: true, pos: 500, ti: 1, tSisa: 30 * 60, vol: 1, selesai: false };
  componentDidMount() { this.iv = setInterval(() => this.detik(), 1000); }
  componentWillUnmount() { clearInterval(this.iv); }
  detik() {
    if (!this.state.main) return;
    this.setState(st => {
      const pos = Math.min(Pemutar.LENGTH, st.pos + 1);
      const tSisa = Math.max(0, st.tSisa - 1);
      const vol = Math.min(1, tSisa / Pemutar.FADE);
      if (pos >= Pemutar.LENGTH) return { pos, selesai: true, main: false };
      if (tSisa === 0) return { pos, tSisa: Pemutar.TIMER[st.ti] * 60, vol: 1, main: false };
      return { pos, tSisa, vol };
    });
  }
  renderVals() {
    const pos = this.state.pos, pct = pos / Pemutar.LENGTH * 100, mm = x => Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0');
    const tm = Pemutar.TIMER[this.state.ti], memelan = this.state.main && this.state.vol < 1;
    return { main: this.state.main, jeda: !this.state.main, label: this.state.main ? 'Jeda' : 'Putar',
      pos, lewat: mm(pos), sisa: mm(Pemutar.LENGTH - pos),
      isi: { position: 'absolute', left: 0, top: 0, bottom: 0, width: pct + '%', borderRadius: 3, background: '#A4D3AB', transition: 'width .4s linear' },
      kenop: { position: 'absolute', left: 'calc(' + pct + '% - 8px)', top: -5, width: 16, height: 16, borderRadius: '50%', background: '#FFFFFF', transition: 'left .4s linear' },
      mundur: () => this.setState(st => ({ pos: Math.max(0, st.pos - 15) })),
      timer: () => this.setState(st => { const ti = (st.ti + 1) % Pemutar.TIMER.length; return { ti, tSisa: Pemutar.TIMER[ti] * 60, vol: 1 }; }),
      tLabel: memelan ? 'Memelan' : tm + ' menit', tAria: 'Berhenti otomatis, ' + tm + ' menit',
      tukar: () => this.setState(s => ({ main: !s.main })) };
  }

  render() {
    if (this.state.selesai) return <Navigate to="/audio-selesai" replace />;
    const __v = this.renderVals() || {};
    return (
      <Screen name="Pemutar" title="Pemutar" style={{ position: "relative", overflow: "hidden", background: "#0F1A2A", color: "#E8EEF5", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0", padding: "8px 24px 32px", display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
          <header style={{ display: "flex", alignItems: "center", minHeight: "56px" }}>
            <DcLink href="HariMalam.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", color: "#E8EEF5", textDecoration: "none", fontWeight: "700" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m6 9 6 6 6-6" />
              </svg>
              <span>
                {"Kecilkan"}
              </span>
            </DcLink>
          </header>
          <div role="img" aria-label="Langit malam menjelang Subuh" style={{ marginTop: "12px", height: "330px", borderRadius: "28px", overflow: "hidden", position: "relative", background: "linear-gradient(180deg,#0B1424 0%,#1A2C47 58%,#3E4A5E 82%,#8A7A5C 100%)" }}>
            <span style={{ position: "absolute", left: "64px", top: "58px", width: "38px", height: "38px", borderRadius: "50%", boxShadow: "inset 9px -3px 0 0 #F2E6C6" }} />
            <span style={{ position: "absolute", left: "0", right: "0", bottom: "0", height: "64px", background: "linear-gradient(180deg,#22304A,#121D30)" }} />
            <span style={{ position: "absolute", left: "-10%", right: "-10%", bottom: "52px", height: "40px", borderRadius: "50%", background: "#16233A" }} />
            <span style={{ position: "absolute", left: "230px", top: "96px", width: "3px", height: "3px", borderRadius: "50%", background: "#F2E6C6", opacity: ".8" }} />
            <span style={{ position: "absolute", left: "300px", top: "54px", width: "2px", height: "2px", borderRadius: "50%", background: "#F2E6C6", opacity: ".7" }} />
          </div>
          <h1 style={{ margin: "26px 0 0", fontSize: "26px", lineHeight: "1.2", fontWeight: "800", letterSpacing: "-.02em" }}>
            {"Ide Mengalir Deras"}
          </h1>
          <p style={{ margin: "4px 0 0", color: "#A3B1C2", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <span>
              {"Malam ke-2 dari 7"}
            </span>
          </p>
          <div style={{ marginTop: "24px" }}>
            <div role="slider" aria-label="Posisi audio" aria-valuemin="0" aria-valuemax="1200" aria-valuenow={__v.pos} tabIndex="0" style={{ height: "6px", borderRadius: "3px", background: "#2A3B52", position: "relative" }}>
              <span style={__v.isi} />
              <span style={__v.kenop} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px", color: "#A3B1C2", fontSize: "14px", fontVariantNumeric: "tabular-nums" }}>
              <span>
                {__v.lewat}
              </span>
              <span>
                {"sisa "}{__v.sisa}
              </span>
            </div>
          </div>
          <div style={{ marginTop: "22px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", alignItems: "center" }}>
            <button onClick={__v.mundur} aria-label="Mundur 15 detik" style={{ justifySelf: "start", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "72px", minHeight: "56px", border: "0", background: "none", color: "#E8EEF5", fontSize: "13px", fontWeight: "700" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              <span>
                {"15 detik"}
              </span>
            </button>
            <button onClick={__v.tukar} aria-label={__v.label} style={{ justifySelf: "center", width: "84px", height: "84px", borderRadius: "42px", border: "0", background: "#A4D3AB", color: "#0A2418", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {__v.main ? (
                <>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <path d="M7 4h2.5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM14.5 4H17a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-2.5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" fill="currentColor" stroke="none" />
                  </svg>
                </>
              ) : null}
              {__v.jeda ? (
                <>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <path d="M6 4.6v14.8a1 1 0 0 0 1.52.85l12.2-7.4a1 1 0 0 0 0-1.7L7.52 3.75A1 1 0 0 0 6 4.6z" fill="currentColor" stroke="none" />
                  </svg>
                </>
              ) : null}
            </button>
            <button onClick={__v.timer} aria-label={__v.tAria} style={{ justifySelf: "end", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "72px", minHeight: "56px", border: "0", background: "none", color: "#E8EEF5", fontSize: "13px", fontWeight: "700" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              <span>
                {__v.tLabel}
              </span>
            </button>
          </div>
          <span style={{ flex: "1" }} />
        </div>
        {" "}
      </Screen>
    );
  }
}
