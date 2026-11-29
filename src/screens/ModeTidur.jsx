// Generated from the design artboard ModeTidur.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './ModeTidur.css';

export default class ModeTidur extends DCLogic {
  renderVals() { return {}; }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="ModeTidur" title="Mode tidur" style={{ position: "relative", overflow: "hidden", background: "#04070C", color: "#56627A", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0", background: "#04070C", color: "#56627A", display: "flex", flexDirection: "column", alignItems: "center", padding: "60px 24px 40px", boxSizing: "border-box" }}>
          <span aria-hidden="true" style={{ width: "30px", height: "30px", borderRadius: "50%", boxShadow: "inset 7px -3px 0 0 #3A4458" }} />
          <div style={{ marginTop: "22px", fontSize: "64px", lineHeight: "1", fontWeight: "300", letterSpacing: "-.02em", color: "#4A5568", fontVariantNumeric: "tabular-nums" }}>
            {"21.47"}
          </div>
          <span style={{ flex: "1" }} />
          <div aria-hidden="true" style={{ width: "200px", height: "200px", borderRadius: "50%", background: "radial-gradient(circle,#16263A 0%,#0B1422 60%,rgba(4,7,12,0) 72%)", animation: "napas 10s ease-in-out infinite" }} />
          <span style={{ flex: "1" }} />
          <div style={{ fontWeight: "700", color: "#5B6880" }}>
            {"Introvert Juga Bisa FYP"}
          </div>
          <div style={{ marginTop: "2px", fontSize: "15px", color: "#46526A" }}>
            {"malam 1, sisa 18 menit"}
          </div>
          <DcLink href="Pemutar.dc.html" style={{ marginTop: "28px", display: "flex", alignItems: "center", justifyContent: "center", width: "100%", minHeight: "52px", borderRadius: "26px", border: "1px solid #1C2636", color: "#6B778F", textDecoration: "none", fontWeight: "700" }}>
            {"Bangunkan layar"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
