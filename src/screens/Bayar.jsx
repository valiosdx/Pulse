// Generated from the design artboard Bayar.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Bayar.css';

export default class Bayar extends DCLogic {
  state = { m: 'qris' };
  renderVals() {
    const m = this.state.m;
    const L = [['qris','QRIS','Semua e-wallet dan m-banking'],['va','Virtual account','BSI, BRI, Mandiri, BNI'],['ew','E-wallet','DANA, OVO, ShopeePay'],['gerai','Gerai','Alfamart, Indomaret']];
    return {
      opsi: L.map(([id, nama, ket]) => { const on = id === m; return { nama, ket, sel: on, pilih: () => this.setState({ m: id }),
        g: { display: 'flex', alignItems: 'center', gap: 12, width: '100%', minHeight: 64, padding: '10px 16px', borderRadius: 18, border: on ? '2px solid #0B6E49' : '1px solid #D5DED6', background: on ? '#FFFFFF' : 'transparent', color: '#13261E', boxSizing: 'border-box' },
        d: { width: 22, height: 22, borderRadius: 11, border: on ? '7px solid #0B6E49' : '2px solid #8FA89A', boxSizing: 'border-box', flex: 'none', background: '#FFFFFF' } }; }),
      isQris: m === 'qris', isVa: m === 'va', isLain: m === 'ew' || m === 'gerai'
    };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Bayar" title="Bayar" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 150px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="RingkasanPesanan.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 32px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <h1 style={{ margin: "0", fontSize: "28px", fontWeight: "800", letterSpacing: "-.02em" }}>
                {"Bayar"}
              </h1>
              <span style={{ fontSize: "22px", fontWeight: "800" }}>
                {"Rp249.000"}
              </span>
            </div>
            <div role="radiogroup" aria-label="Cara bayar" style={{ marginTop: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {(__v.opsi || []).map((o, $index) => (
                <React.Fragment key={$index}>
                  <button role="radio" aria-checked={o?.sel} onClick={o?.pilih} style={o?.g}>
                    <span style={o?.d} />
                    <span style={{ flex: "1", minWidth: "0", textAlign: "left" }}>
                      <span style={{ display: "block", fontWeight: "800" }}>
                        {o?.nama}
                      </span>
                      <span style={{ display: "block", color: "#4E6158", fontSize: "14px" }}>
                        {o?.ket}
                      </span>
                    </span>
                  </button>
                </React.Fragment>
              ))}
            </div>
            {__v.isQris ? (
              <>
                <div style={{ marginTop: "20px", padding: "20px", borderRadius: "24px", background: "#FFFFFF", border: "1px solid #D5DED6", display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <svg role="img" aria-label="Kode QRIS contoh" viewBox="0 0 180 180" width="180" height="180" style={{ display: "block" }}>
                    <rect width="180" height="180" fill="#FFFFFF" />
                    <g fill="#13261E">
                      <rect x="57.6" y="0.0" width="7.4" height="7.4" />
                      <rect x="64.8" y="0.0" width="7.4" height="7.4" />
                      <rect x="79.2" y="0.0" width="7.4" height="7.4" />
                      <rect x="93.6" y="0.0" width="7.4" height="7.4" />
                      <rect x="100.8" y="0.0" width="7.4" height="7.4" />
                      <rect x="115.2" y="0.0" width="7.4" height="7.4" />
                      <rect x="57.6" y="7.2" width="7.4" height="7.4" />
                      <rect x="64.8" y="7.2" width="7.4" height="7.4" />
                      <rect x="72.0" y="7.2" width="7.4" height="7.4" />
                      <rect x="79.2" y="7.2" width="7.4" height="7.4" />
                      <rect x="93.6" y="7.2" width="7.4" height="7.4" />
                      <rect x="100.8" y="7.2" width="7.4" height="7.4" />
                      <rect x="64.8" y="14.4" width="7.4" height="7.4" />
                      <rect x="79.2" y="14.4" width="7.4" height="7.4" />
                      <rect x="93.6" y="14.4" width="7.4" height="7.4" />
                      <rect x="100.8" y="14.4" width="7.4" height="7.4" />
                      <rect x="108.0" y="14.4" width="7.4" height="7.4" />
                      <rect x="115.2" y="14.4" width="7.4" height="7.4" />
                      <rect x="64.8" y="21.6" width="7.4" height="7.4" />
                      <rect x="86.4" y="21.6" width="7.4" height="7.4" />
                      <rect x="100.8" y="21.6" width="7.4" height="7.4" />
                      <rect x="108.0" y="21.6" width="7.4" height="7.4" />
                      <rect x="115.2" y="21.6" width="7.4" height="7.4" />
                      <rect x="64.8" y="28.8" width="7.4" height="7.4" />
                      <rect x="72.0" y="28.8" width="7.4" height="7.4" />
                      <rect x="86.4" y="28.8" width="7.4" height="7.4" />
                      <rect x="93.6" y="28.8" width="7.4" height="7.4" />
                      <rect x="115.2" y="28.8" width="7.4" height="7.4" />
                      <rect x="86.4" y="36.0" width="7.4" height="7.4" />
                      <rect x="100.8" y="36.0" width="7.4" height="7.4" />
                      <rect x="108.0" y="36.0" width="7.4" height="7.4" />
                      <rect x="57.6" y="43.2" width="7.4" height="7.4" />
                      <rect x="72.0" y="43.2" width="7.4" height="7.4" />
                      <rect x="108.0" y="43.2" width="7.4" height="7.4" />
                      <rect x="72.0" y="50.4" width="7.4" height="7.4" />
                      <rect x="93.6" y="50.4" width="7.4" height="7.4" />
                      <rect x="108.0" y="50.4" width="7.4" height="7.4" />
                      <rect x="21.6" y="57.6" width="7.4" height="7.4" />
                      <rect x="28.8" y="57.6" width="7.4" height="7.4" />
                      <rect x="43.2" y="57.6" width="7.4" height="7.4" />
                      <rect x="50.4" y="57.6" width="7.4" height="7.4" />
                      <rect x="57.6" y="57.6" width="7.4" height="7.4" />
                      <rect x="64.8" y="57.6" width="7.4" height="7.4" />
                      <rect x="72.0" y="57.6" width="7.4" height="7.4" />
                      <rect x="86.4" y="57.6" width="7.4" height="7.4" />
                      <rect x="93.6" y="57.6" width="7.4" height="7.4" />
                      <rect x="100.8" y="57.6" width="7.4" height="7.4" />
                      <rect x="115.2" y="57.6" width="7.4" height="7.4" />
                      <rect x="122.4" y="57.6" width="7.4" height="7.4" />
                      <rect x="158.4" y="57.6" width="7.4" height="7.4" />
                      <rect x="165.6" y="57.6" width="7.4" height="7.4" />
                      <rect x="172.8" y="57.6" width="7.4" height="7.4" />
                      <rect x="14.4" y="64.8" width="7.4" height="7.4" />
                      <rect x="21.6" y="64.8" width="7.4" height="7.4" />
                      <rect x="28.8" y="64.8" width="7.4" height="7.4" />
                      <rect x="36.0" y="64.8" width="7.4" height="7.4" />
                      <rect x="57.6" y="64.8" width="7.4" height="7.4" />
                      <rect x="64.8" y="64.8" width="7.4" height="7.4" />
                      <rect x="72.0" y="64.8" width="7.4" height="7.4" />
                      <rect x="79.2" y="64.8" width="7.4" height="7.4" />
                      <rect x="129.6" y="64.8" width="7.4" height="7.4" />
                      <rect x="165.6" y="64.8" width="7.4" height="7.4" />
                      <rect x="172.8" y="64.8" width="7.4" height="7.4" />
                      <rect x="0.0" y="72.0" width="7.4" height="7.4" />
                      <rect x="14.4" y="72.0" width="7.4" height="7.4" />
                      <rect x="21.6" y="72.0" width="7.4" height="7.4" />
                      <rect x="28.8" y="72.0" width="7.4" height="7.4" />
                      <rect x="36.0" y="72.0" width="7.4" height="7.4" />
                      <rect x="43.2" y="72.0" width="7.4" height="7.4" />
                      <rect x="50.4" y="72.0" width="7.4" height="7.4" />
                      <rect x="57.6" y="72.0" width="7.4" height="7.4" />
                      <rect x="64.8" y="72.0" width="7.4" height="7.4" />
                      <rect x="72.0" y="72.0" width="7.4" height="7.4" />
                      <rect x="79.2" y="72.0" width="7.4" height="7.4" />
                      <rect x="86.4" y="72.0" width="7.4" height="7.4" />
                      <rect x="108.0" y="72.0" width="7.4" height="7.4" />
                      <rect x="115.2" y="72.0" width="7.4" height="7.4" />
                      <rect x="122.4" y="72.0" width="7.4" height="7.4" />
                      <rect x="129.6" y="72.0" width="7.4" height="7.4" />
                      <rect x="136.8" y="72.0" width="7.4" height="7.4" />
                      <rect x="158.4" y="72.0" width="7.4" height="7.4" />
                      <rect x="172.8" y="72.0" width="7.4" height="7.4" />
                      <rect x="0.0" y="79.2" width="7.4" height="7.4" />
                      <rect x="7.2" y="79.2" width="7.4" height="7.4" />
                      <rect x="14.4" y="79.2" width="7.4" height="7.4" />
                      <rect x="28.8" y="79.2" width="7.4" height="7.4" />
                      <rect x="36.0" y="79.2" width="7.4" height="7.4" />
                      <rect x="57.6" y="79.2" width="7.4" height="7.4" />
                      <rect x="72.0" y="79.2" width="7.4" height="7.4" />
                      <rect x="108.0" y="79.2" width="7.4" height="7.4" />
                      <rect x="115.2" y="79.2" width="7.4" height="7.4" />
                      <rect x="122.4" y="79.2" width="7.4" height="7.4" />
                      <rect x="151.2" y="79.2" width="7.4" height="7.4" />
                      <rect x="158.4" y="79.2" width="7.4" height="7.4" />
                      <rect x="28.8" y="86.4" width="7.4" height="7.4" />
                      <rect x="43.2" y="86.4" width="7.4" height="7.4" />
                      <rect x="50.4" y="86.4" width="7.4" height="7.4" />
                      <rect x="57.6" y="86.4" width="7.4" height="7.4" />
                      <rect x="64.8" y="86.4" width="7.4" height="7.4" />
                      <rect x="72.0" y="86.4" width="7.4" height="7.4" />
                      <rect x="93.6" y="86.4" width="7.4" height="7.4" />
                      <rect x="122.4" y="86.4" width="7.4" height="7.4" />
                      <rect x="129.6" y="86.4" width="7.4" height="7.4" />
                      <rect x="136.8" y="86.4" width="7.4" height="7.4" />
                      <rect x="144.0" y="86.4" width="7.4" height="7.4" />
                      <rect x="151.2" y="86.4" width="7.4" height="7.4" />
                      <rect x="0.0" y="93.6" width="7.4" height="7.4" />
                      <rect x="21.6" y="93.6" width="7.4" height="7.4" />
                      <rect x="57.6" y="93.6" width="7.4" height="7.4" />
                      <rect x="64.8" y="93.6" width="7.4" height="7.4" />
                      <rect x="79.2" y="93.6" width="7.4" height="7.4" />
                      <rect x="100.8" y="93.6" width="7.4" height="7.4" />
                      <rect x="108.0" y="93.6" width="7.4" height="7.4" />
                      <rect x="129.6" y="93.6" width="7.4" height="7.4" />
                      <rect x="136.8" y="93.6" width="7.4" height="7.4" />
                      <rect x="144.0" y="93.6" width="7.4" height="7.4" />
                      <rect x="165.6" y="93.6" width="7.4" height="7.4" />
                      <rect x="14.4" y="100.8" width="7.4" height="7.4" />
                      <rect x="28.8" y="100.8" width="7.4" height="7.4" />
                      <rect x="36.0" y="100.8" width="7.4" height="7.4" />
                      <rect x="72.0" y="100.8" width="7.4" height="7.4" />
                      <rect x="93.6" y="100.8" width="7.4" height="7.4" />
                      <rect x="100.8" y="100.8" width="7.4" height="7.4" />
                      <rect x="108.0" y="100.8" width="7.4" height="7.4" />
                      <rect x="115.2" y="100.8" width="7.4" height="7.4" />
                      <rect x="129.6" y="100.8" width="7.4" height="7.4" />
                      <rect x="136.8" y="100.8" width="7.4" height="7.4" />
                      <rect x="144.0" y="100.8" width="7.4" height="7.4" />
                      <rect x="158.4" y="100.8" width="7.4" height="7.4" />
                      <rect x="165.6" y="100.8" width="7.4" height="7.4" />
                      <rect x="7.2" y="108.0" width="7.4" height="7.4" />
                      <rect x="43.2" y="108.0" width="7.4" height="7.4" />
                      <rect x="50.4" y="108.0" width="7.4" height="7.4" />
                      <rect x="57.6" y="108.0" width="7.4" height="7.4" />
                      <rect x="64.8" y="108.0" width="7.4" height="7.4" />
                      <rect x="79.2" y="108.0" width="7.4" height="7.4" />
                      <rect x="86.4" y="108.0" width="7.4" height="7.4" />
                      <rect x="108.0" y="108.0" width="7.4" height="7.4" />
                      <rect x="136.8" y="108.0" width="7.4" height="7.4" />
                      <rect x="151.2" y="108.0" width="7.4" height="7.4" />
                      <rect x="158.4" y="108.0" width="7.4" height="7.4" />
                      <rect x="21.6" y="115.2" width="7.4" height="7.4" />
                      <rect x="57.6" y="115.2" width="7.4" height="7.4" />
                      <rect x="72.0" y="115.2" width="7.4" height="7.4" />
                      <rect x="108.0" y="115.2" width="7.4" height="7.4" />
                      <rect x="136.8" y="115.2" width="7.4" height="7.4" />
                      <rect x="144.0" y="115.2" width="7.4" height="7.4" />
                      <rect x="151.2" y="115.2" width="7.4" height="7.4" />
                      <rect x="158.4" y="115.2" width="7.4" height="7.4" />
                      <rect x="165.6" y="115.2" width="7.4" height="7.4" />
                      <rect x="172.8" y="115.2" width="7.4" height="7.4" />
                      <rect x="79.2" y="122.4" width="7.4" height="7.4" />
                      <rect x="100.8" y="122.4" width="7.4" height="7.4" />
                      <rect x="122.4" y="122.4" width="7.4" height="7.4" />
                      <rect x="136.8" y="122.4" width="7.4" height="7.4" />
                      <rect x="165.6" y="122.4" width="7.4" height="7.4" />
                      <rect x="172.8" y="122.4" width="7.4" height="7.4" />
                      <rect x="64.8" y="129.6" width="7.4" height="7.4" />
                      <rect x="72.0" y="129.6" width="7.4" height="7.4" />
                      <rect x="79.2" y="129.6" width="7.4" height="7.4" />
                      <rect x="93.6" y="129.6" width="7.4" height="7.4" />
                      <rect x="108.0" y="129.6" width="7.4" height="7.4" />
                      <rect x="115.2" y="129.6" width="7.4" height="7.4" />
                      <rect x="122.4" y="129.6" width="7.4" height="7.4" />
                      <rect x="144.0" y="129.6" width="7.4" height="7.4" />
                      <rect x="172.8" y="129.6" width="7.4" height="7.4" />
                      <rect x="57.6" y="136.8" width="7.4" height="7.4" />
                      <rect x="64.8" y="136.8" width="7.4" height="7.4" />
                      <rect x="79.2" y="136.8" width="7.4" height="7.4" />
                      <rect x="86.4" y="136.8" width="7.4" height="7.4" />
                      <rect x="93.6" y="136.8" width="7.4" height="7.4" />
                      <rect x="115.2" y="136.8" width="7.4" height="7.4" />
                      <rect x="122.4" y="136.8" width="7.4" height="7.4" />
                      <rect x="151.2" y="136.8" width="7.4" height="7.4" />
                      <rect x="158.4" y="136.8" width="7.4" height="7.4" />
                      <rect x="172.8" y="136.8" width="7.4" height="7.4" />
                      <rect x="57.6" y="144.0" width="7.4" height="7.4" />
                      <rect x="86.4" y="144.0" width="7.4" height="7.4" />
                      <rect x="100.8" y="144.0" width="7.4" height="7.4" />
                      <rect x="115.2" y="144.0" width="7.4" height="7.4" />
                      <rect x="122.4" y="144.0" width="7.4" height="7.4" />
                      <rect x="144.0" y="144.0" width="7.4" height="7.4" />
                      <rect x="151.2" y="144.0" width="7.4" height="7.4" />
                      <rect x="165.6" y="144.0" width="7.4" height="7.4" />
                      <rect x="172.8" y="144.0" width="7.4" height="7.4" />
                      <rect x="57.6" y="151.2" width="7.4" height="7.4" />
                      <rect x="64.8" y="151.2" width="7.4" height="7.4" />
                      <rect x="72.0" y="151.2" width="7.4" height="7.4" />
                      <rect x="79.2" y="151.2" width="7.4" height="7.4" />
                      <rect x="86.4" y="151.2" width="7.4" height="7.4" />
                      <rect x="100.8" y="151.2" width="7.4" height="7.4" />
                      <rect x="115.2" y="151.2" width="7.4" height="7.4" />
                      <rect x="122.4" y="151.2" width="7.4" height="7.4" />
                      <rect x="129.6" y="151.2" width="7.4" height="7.4" />
                      <rect x="136.8" y="151.2" width="7.4" height="7.4" />
                      <rect x="144.0" y="151.2" width="7.4" height="7.4" />
                      <rect x="165.6" y="151.2" width="7.4" height="7.4" />
                      <rect x="172.8" y="151.2" width="7.4" height="7.4" />
                      <rect x="64.8" y="158.4" width="7.4" height="7.4" />
                      <rect x="79.2" y="158.4" width="7.4" height="7.4" />
                      <rect x="100.8" y="158.4" width="7.4" height="7.4" />
                      <rect x="129.6" y="158.4" width="7.4" height="7.4" />
                      <rect x="158.4" y="158.4" width="7.4" height="7.4" />
                      <rect x="165.6" y="158.4" width="7.4" height="7.4" />
                      <rect x="172.8" y="158.4" width="7.4" height="7.4" />
                      <rect x="57.6" y="165.6" width="7.4" height="7.4" />
                      <rect x="64.8" y="165.6" width="7.4" height="7.4" />
                      <rect x="79.2" y="165.6" width="7.4" height="7.4" />
                      <rect x="86.4" y="165.6" width="7.4" height="7.4" />
                      <rect x="93.6" y="165.6" width="7.4" height="7.4" />
                      <rect x="122.4" y="165.6" width="7.4" height="7.4" />
                      <rect x="129.6" y="165.6" width="7.4" height="7.4" />
                      <rect x="136.8" y="165.6" width="7.4" height="7.4" />
                      <rect x="144.0" y="165.6" width="7.4" height="7.4" />
                      <rect x="151.2" y="165.6" width="7.4" height="7.4" />
                      <rect x="158.4" y="165.6" width="7.4" height="7.4" />
                      <rect x="165.6" y="165.6" width="7.4" height="7.4" />
                      <rect x="72.0" y="172.8" width="7.4" height="7.4" />
                      <rect x="86.4" y="172.8" width="7.4" height="7.4" />
                      <rect x="93.6" y="172.8" width="7.4" height="7.4" />
                      <rect x="100.8" y="172.8" width="7.4" height="7.4" />
                      <rect x="108.0" y="172.8" width="7.4" height="7.4" />
                      <rect x="115.2" y="172.8" width="7.4" height="7.4" />
                      <rect x="129.6" y="172.8" width="7.4" height="7.4" />
                      <rect x="144.0" y="172.8" width="7.4" height="7.4" />
                      <rect x="151.2" y="172.8" width="7.4" height="7.4" />
                      <rect x="158.4" y="172.8" width="7.4" height="7.4" />
                      <rect x="165.6" y="172.8" width="7.4" height="7.4" />
                      <rect x="172.8" y="172.8" width="7.4" height="7.4" />
                    </g>
                    <rect x="0.0" y="0.0" width="50.4" height="50.4" fill="#13261E" />
                    <rect x="7.2" y="7.2" width="36.0" height="36.0" fill="#FFFFFF" />
                    <rect x="14.4" y="14.4" width="21.6" height="21.6" fill="#13261E" />
                    <rect x="129.6" y="0.0" width="50.4" height="50.4" fill="#13261E" />
                    <rect x="136.8" y="7.2" width="36.0" height="36.0" fill="#FFFFFF" />
                    <rect x="144.0" y="14.4" width="21.6" height="21.6" fill="#13261E" />
                    <rect x="0.0" y="129.6" width="50.4" height="50.4" fill="#13261E" />
                    <rect x="7.2" y="136.8" width="36.0" height="36.0" fill="#FFFFFF" />
                    <rect x="14.4" y="144.0" width="21.6" height="21.6" fill="#13261E" />
                    <rect x="70.0" y="70.0" width="40.0" height="40.0" rx="6" fill="#FFFFFF" />
                    <g transform="translate(74.4 73.0) scale(.26)">
                      <path d="M56 132 C57 108 58 82 58 58 L62 58 C63 82 64 108 66 132 Z" fill="#0B6E49" />
                      <path d="M60 58 Q26 40 10 74 Q32 52 60 58 Z" fill="#0B6E49" />
                      <path d="M60 58 Q94 40 110 74 Q88 52 60 58 Z" fill="#0B6E49" />
                      <path d="M60 58 Q36 22 14 40 Q38 34 60 58 Z" fill="#0B6E49" />
                      <path d="M60 58 Q84 22 106 40 Q82 34 60 58 Z" fill="#0B6E49" />
                      <path d="M60 58 Q44 34 38 14 Q54 32 60 58 Z" fill="#0B6E49" />
                      <path d="M60 58 Q76 34 82 14 Q66 32 60 58 Z" fill="#0B6E49" />
                      <path d="M60 58 Q54 30 60 6 Q66 30 60 58 Z" fill="#0B6E49" />
                    </g>
                  </svg>
                  <div style={{ marginTop: "12px", fontWeight: "800" }}>
                    {"Pindai dengan aplikasi apa saja"}
                  </div>
                  <div style={{ color: "#4E6158", fontSize: "14px" }}>
                    {"berlaku sampai 23.59 malam ini"}
                  </div>
                </div>
              </>
            ) : null}
            {__v.isVa ? (
              <>
                <div style={{ marginTop: "20px", padding: "20px", borderRadius: "24px", background: "#FFFFFF", border: "1px solid #D5DED6" }}>
                  <div style={{ color: "#4E6158", fontSize: "14px" }}>
                    {"Nomor virtual account BSI"}
                  </div>
                  <div style={{ marginTop: "4px", fontSize: "26px", fontWeight: "800", letterSpacing: ".04em", fontVariantNumeric: "tabular-nums" }}>
                    {"7009 0812 3456 789"}
                  </div>
                  <div style={{ color: "#4E6158", fontSize: "14px", marginTop: "4px" }} />
                </div>
              </>
            ) : null}
            {__v.isLain ? (
              <>

              </>
            ) : null}
            <p style={{ margin: "18px 0 0", color: "#4E6158", fontSize: "13px" }}>
              {"Diproses aman oleh Xendit."}
            </p>
          </div>
          {" "}
        </div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 26px", background: "#F2F5F0", borderTop: "1px solid #D5DED6" }}>
          <DcLink href="BayarBerhasil.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
            {"Saya sudah bayar"}
          </DcLink>
          <DcLink href="MenungguBayar.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "44px", marginTop: "4px", fontWeight: "800", fontSize: "15px", textDecoration: "none" }}>
            {"Bayar nanti"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
