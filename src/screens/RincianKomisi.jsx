// Generated from the design artboard RincianKomisi.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './RincianKomisi.css';

export default class RincianKomisi extends DCLogic {
  state = { b: 2 };
  renderVals() {
    const rp = n => 'Rp' + n.toLocaleString('id-ID');
    const D = [
      { t: 'Sep', cair: 121006, siap: 0, tahan: 0, j: [[1, 121006, 0], [0, 0, 0], [0, 0, 0]] },
      { t: 'Okt', cair: 143212, siap: 0, tahan: 0, j: [[1, 121006, 0], [1, 22206, 0], [0, 0, 0]] },
      { t: 'Nov', cair: 0, siap: 365512, tahan: 165418, j: [[3, 486518, 0], [2, 44412, 0], [0, 0, 0]] }
    ];
    const d = D[this.state.b], tot = d.cair + d.siap + d.tahan || 1, mx = Math.max(1, ...d.j.map(x => x[1]));
    const names = ['Program', 'Member', 'Audio satuan'];
    const w = (v, c) => ({ display: 'block', width: (v / tot * 100) + '%', background: c });
    return {
      bulan: D.map((x, i) => { const on = i === this.state.b; return { t: x.t, sel: on, pilih: () => this.setState({ b: i }),
        g: { minHeight: 44, borderRadius: 22, border: 0, background: on ? '#FFFFFF' : 'transparent', color: on ? '#0B5A3C' : '#4E6158', fontWeight: 800, fontSize: 15, boxShadow: on ? '0 1px 3px rgba(19,38,30,.15)' : 'none' } }; }),
      total: rp(d.cair + d.siap + d.tahan), cair: rp(d.cair), siap: rp(d.siap), tahan: rp(d.tahan),
      aria: 'Sudah cair ' + rp(d.cair) + ', siap cair ' + rp(d.siap) + ', tertahan ' + rp(d.tahan),
      wCair: w(d.cair, '#0A2A1E'), wSiap: w(d.siap, '#0B6E49'), wTahan: w(d.tahan, '#E3C17A'),
      jenis: d.j.map((x, i) => ({ n: names[i], v: rp(x[1]), x: x[0] + ' pembelian', bar: { height: '100%', width: (x[1] / mx * 100) + '%', borderRadius: 4, background: '#4FA877' } }))
    };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="RincianKomisi" title="Rincian komisi" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="DasborMitra.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Mitra"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 32px" }}>
            <h1 style={{ margin: "0px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Rincian komisi"}
            </h1>
            <div role="tablist" aria-label="Bulan" style={{ marginTop: "16px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "6px", padding: "5px", borderRadius: "26px", background: "#E2ECE3" }}>
              {(__v.bulan || []).map((b, $index) => (
                <React.Fragment key={$index}>
                  <button role="tab" aria-selected={b?.sel} onClick={b?.pilih} style={b?.g}>
                    {b?.t}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <div style={{ marginTop: "22px" }}>
              <div style={{ color: "#4E6158", fontSize: "14px" }}>
                {"Total komisi"}
              </div>
              <div style={{ fontSize: "34px", fontWeight: "800", letterSpacing: "-.02em" }}>
                {__v.total}
              </div>
              <div role="img" aria-label={__v.aria} style={{ marginTop: "12px", display: "flex", height: "16px", borderRadius: "8px", overflow: "hidden", background: "#E2E8E2" }}>
                <span style={__v.wCair} />
                <span style={__v.wSiap} />
                <span style={__v.wTahan} />
              </div>
              <div style={{ marginTop: "12px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px", fontSize: "13px" }}>
                <div>
                  <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "3px", background: "#0A2A1E" }} />
                  {" Sudah cair"}
                  <div style={{ fontWeight: "800", fontSize: "15px" }}>
                    {__v.cair}
                  </div>
                </div>
                <div>
                  <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "3px", background: "#0B6E49" }} />
                  {" Siap cair"}
                  <div style={{ fontWeight: "800", fontSize: "15px" }}>
                    {__v.siap}
                  </div>
                </div>
                <div>
                  <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "3px", background: "#E3C17A" }} />
                  {" Tertahan"}
                  <div style={{ fontWeight: "800", fontSize: "15px" }}>
                    {__v.tahan}
                  </div>
                </div>
              </div>
            </div>
            <h2 style={{ margin: "30px 0 2px", fontSize: "18px", fontWeight: "800" }}>
              {"Per jenis"}
            </h2>
            <ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
              {(__v.jenis || []).map((j, $index) => (
                <React.Fragment key={$index}>
                  <li style={{ padding: "12px 0", borderBottom: "1px solid #D5DED6" }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontWeight: "700" }}>
                        {j?.n}
                      </span>
                      <span style={{ fontWeight: "800" }}>
                        {j?.v}
                      </span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#4E6158", fontSize: "14px" }}>
                      <span>
                        {j?.x}
                      </span>
                    </div>
                    <div style={{ marginTop: "8px", height: "8px", borderRadius: "4px", background: "#E2E8E2" }}>
                      <div style={j?.bar} />
                    </div>
                  </li>
                </React.Fragment>
              ))}
            </ul>
            <div style={{ marginTop: "20px", padding: "16px", borderRadius: "18px", background: "#F7EFD9", color: "#6B5A33", fontSize: "14px" }}>
              {"Rincian per produk muncul setelah 5 pembelian."}
            </div>
            <p style={{ margin: "26px 0 0", color: "#4E6158", fontSize: "13px", textAlign: "center" }}>
              {"Tanpa janji penghasilan; hasil ikhtiar di tangan Allah."}
            </p>
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
