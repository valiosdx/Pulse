// Generated from the design artboard HentikanLangganan.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './HentikanLangganan.css';

export default class HentikanLangganan extends DCLogic {
  state = { done: false };
  renderVals() {
    return { belum: !this.state.done, sudah: this.state.done, stop: () => this.setState({ done: true }) };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="HentikanLangganan" title="Hentikan perpanjangan" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="MemberSaya.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Member Saya"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 40px" }}>
            {__v.belum ? (
              <>
                <h1 style={{ margin: "4px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
                  {"Hentikan perpanjangan?"}
                </h1>
                <div className="naik" style={{ marginTop: "18px", padding: "18px 18px 8px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: "800", fontSize: "18px" }}>
                      {"Desember 2026"}
                    </span>
                    <span style={{ color: "#0B6E49", fontWeight: "800" }}>
                      {"Aktif sampai 12"}
                    </span>
                  </div>
                  <svg role="img" aria-label="Kalender Desember 2026, akses aktif sampai tanggal 12" viewBox="0 0 284 250" width="100%" style={{ display: "block" }}>
                    <text x="22" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6B7C73" fontFamily="Plus Jakarta Sans,system-ui">
                      {"S"}
                    </text>
                    <text x="62" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6B7C73" fontFamily="Plus Jakarta Sans,system-ui">
                      {"S"}
                    </text>
                    <text x="102" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6B7C73" fontFamily="Plus Jakarta Sans,system-ui">
                      {"R"}
                    </text>
                    <text x="142" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6B7C73" fontFamily="Plus Jakarta Sans,system-ui">
                      {"K"}
                    </text>
                    <text x="182" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6B7C73" fontFamily="Plus Jakarta Sans,system-ui">
                      {"J"}
                    </text>
                    <text x="222" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6B7C73" fontFamily="Plus Jakarta Sans,system-ui">
                      {"S"}
                    </text>
                    <text x="262" y="40" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6B7C73" fontFamily="Plus Jakarta Sans,system-ui">
                      {"M"}
                    </text>
                    <g>
                      <circle cx="62" cy="70" r="15" fill="#E2ECE3" />
                      <text x="62" y="74" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B6E49" fontFamily="Plus Jakarta Sans,system-ui">
                        {"1"}
                      </text>
                    </g>
                    <g>
                      <circle cx="102" cy="70" r="15" fill="#E2ECE3" />
                      <text x="102" y="74" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B6E49" fontFamily="Plus Jakarta Sans,system-ui">
                        {"2"}
                      </text>
                    </g>
                    <g>
                      <circle cx="142" cy="70" r="15" fill="#E2ECE3" />
                      <text x="142" y="74" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B6E49" fontFamily="Plus Jakarta Sans,system-ui">
                        {"3"}
                      </text>
                    </g>
                    <g>
                      <circle cx="182" cy="70" r="15" fill="#E2ECE3" />
                      <text x="182" y="74" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B6E49" fontFamily="Plus Jakarta Sans,system-ui">
                        {"4"}
                      </text>
                    </g>
                    <g>
                      <circle cx="222" cy="70" r="15" fill="#E2ECE3" />
                      <text x="222" y="74" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B6E49" fontFamily="Plus Jakarta Sans,system-ui">
                        {"5"}
                      </text>
                    </g>
                    <g>
                      <circle cx="262" cy="70" r="15" fill="#E2ECE3" />
                      <text x="262" y="74" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B6E49" fontFamily="Plus Jakarta Sans,system-ui">
                        {"6"}
                      </text>
                    </g>
                    <g>
                      <circle cx="22" cy="104" r="15" fill="#E2ECE3" />
                      <text x="22" y="108" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B6E49" fontFamily="Plus Jakarta Sans,system-ui">
                        {"7"}
                      </text>
                    </g>
                    <g>
                      <circle cx="62" cy="104" r="15" fill="#E2ECE3" />
                      <text x="62" y="108" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B6E49" fontFamily="Plus Jakarta Sans,system-ui">
                        {"8"}
                      </text>
                    </g>
                    <g>
                      <circle cx="102" cy="104" r="15" fill="#E2ECE3" />
                      <text x="102" y="108" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B6E49" fontFamily="Plus Jakarta Sans,system-ui">
                        {"9"}
                      </text>
                    </g>
                    <g>
                      <circle cx="142" cy="104" r="15" fill="#E2ECE3" />
                      <text x="142" y="108" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B6E49" fontFamily="Plus Jakarta Sans,system-ui">
                        {"10"}
                      </text>
                    </g>
                    <g>
                      <circle cx="182" cy="104" r="15" fill="#E2ECE3" />
                      <text x="182" y="108" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0B6E49" fontFamily="Plus Jakarta Sans,system-ui">
                        {"11"}
                      </text>
                    </g>
                    <g className="halo">
                      <circle cx="222" cy="104" r="15" fill="#0B6E49" />
                      <text x="222" y="108" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF" fontFamily="Plus Jakarta Sans,system-ui">
                        {"12"}
                      </text>
                    </g>
                    <g>
                      <circle cx="262" cy="104" r="15" fill="transparent" />
                      <text x="262" y="108" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"13"}
                      </text>
                    </g>
                    <g>
                      <circle cx="22" cy="138" r="15" fill="transparent" />
                      <text x="22" y="142" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"14"}
                      </text>
                    </g>
                    <g>
                      <circle cx="62" cy="138" r="15" fill="transparent" />
                      <text x="62" y="142" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"15"}
                      </text>
                    </g>
                    <g>
                      <circle cx="102" cy="138" r="15" fill="transparent" />
                      <text x="102" y="142" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"16"}
                      </text>
                    </g>
                    <g>
                      <circle cx="142" cy="138" r="15" fill="transparent" />
                      <text x="142" y="142" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"17"}
                      </text>
                    </g>
                    <g>
                      <circle cx="182" cy="138" r="15" fill="transparent" />
                      <text x="182" y="142" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"18"}
                      </text>
                    </g>
                    <g>
                      <circle cx="222" cy="138" r="15" fill="transparent" />
                      <text x="222" y="142" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"19"}
                      </text>
                    </g>
                    <g>
                      <circle cx="262" cy="138" r="15" fill="transparent" />
                      <text x="262" y="142" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"20"}
                      </text>
                    </g>
                    <g>
                      <circle cx="22" cy="172" r="15" fill="transparent" />
                      <text x="22" y="176" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"21"}
                      </text>
                    </g>
                    <g>
                      <circle cx="62" cy="172" r="15" fill="transparent" />
                      <text x="62" y="176" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"22"}
                      </text>
                    </g>
                    <g>
                      <circle cx="102" cy="172" r="15" fill="transparent" />
                      <text x="102" y="176" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"23"}
                      </text>
                    </g>
                    <g>
                      <circle cx="142" cy="172" r="15" fill="transparent" />
                      <text x="142" y="176" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"24"}
                      </text>
                    </g>
                    <g>
                      <circle cx="182" cy="172" r="15" fill="transparent" />
                      <text x="182" y="176" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"25"}
                      </text>
                    </g>
                    <g>
                      <circle cx="222" cy="172" r="15" fill="transparent" />
                      <text x="222" y="176" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"26"}
                      </text>
                    </g>
                    <g>
                      <circle cx="262" cy="172" r="15" fill="transparent" />
                      <text x="262" y="176" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"27"}
                      </text>
                    </g>
                    <g>
                      <circle cx="22" cy="206" r="15" fill="transparent" />
                      <text x="22" y="210" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"28"}
                      </text>
                    </g>
                    <g>
                      <circle cx="62" cy="206" r="15" fill="transparent" />
                      <text x="62" y="210" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"29"}
                      </text>
                    </g>
                    <g>
                      <circle cx="102" cy="206" r="15" fill="transparent" />
                      <text x="102" y="210" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"30"}
                      </text>
                    </g>
                    <g>
                      <circle cx="142" cy="206" r="15" fill="transparent" />
                      <text x="142" y="210" textAnchor="middle" fontSize="13" fontWeight="600" fill="#9AA8A0" fontFamily="Plus Jakarta Sans,system-ui">
                        {"31"}
                      </text>
                    </g>
                  </svg>
                </div>
                <div style={{ marginTop: "12px", display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div className="naik" style={{ animationDelay: "0.10s", display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
                    <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "18px", background: "#E2ECE3", color: "#0B6E49", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                        <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
                      </svg>
                    </span>
                    <span style={{ flex: "1", minWidth: "0" }}>
                      <span style={{ display: "block", fontWeight: "800", lineHeight: "1.3" }}>
                        {"Program yang dibeli tetap milik Anda"}
                      </span>
                    </span>
                  </div>
                  <div className="naik" style={{ animationDelay: "0.20s", display: "flex", alignItems: "center", gap: "14px", padding: "14px", borderRadius: "24px", background: "#FFFFFF", boxShadow: "0 1px 2px rgba(19,38,30,.06),0 8px 24px -12px rgba(19,38,30,.18)" }}>
                    <span style={{ flex: "none", width: "52px", height: "52px", borderRadius: "18px", background: "#F7EFD9", color: "#8A6412", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                      </svg>
                    </span>
                    <span style={{ flex: "1", minWidth: "0" }}>
                      <span style={{ display: "block", fontWeight: "800", lineHeight: "1.3" }}>
                        {"Audio Ibadah gratis tetap bisa"}
                      </span>
                    </span>
                  </div>
                </div>
                <DcLink href="MemberSaya.dc.html" style={{ marginTop: "24px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
                  {"Tetap lanjut"}
                </DcLink>
                <button onClick={__v.stop} style={{ marginTop: "10px", width: "100%", minHeight: "52px", borderRadius: "26px", border: "1.5px solid #E2C4BC", background: "transparent", color: "#A84A38", fontWeight: "800", fontSize: "16px" }}>
                  {"Hentikan"}
                </button>
              </>
            ) : null}
            {__v.sudah ? (
              <>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", paddingTop: "60px" }}>
                  <svg aria-hidden="true" viewBox="0 0 200 200" width="180" height="180" style={{ display: "block" }}>
                    <circle className="halo" cx="100" cy="100" r="86" fill="#E2ECE3" />
                    <circle cx="100" cy="100" r="58" fill="#0B6E49" />
                    <path d="M74 101 l17 17 l36 -38" fill="none" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <h1 style={{ margin: "20px 0 0", fontSize: "26px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
                    {"Perpanjangan dihentikan"}
                  </h1>
                  <p style={{ margin: "8px 0 0", color: "#4E6158", fontSize: "17px" }}>
                    {"Akses tetap sampai 12 Desember 2026."}
                  </p>
                  <DcLink href="Akun.dc.html" style={{ marginTop: "32px", alignSelf: "stretch", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
                    {"Kembali ke Akun"}
                  </DcLink>
                  <DcLink href="MemberSaya.dc.html" style={{ marginTop: "6px", minHeight: "48px", display: "flex", alignItems: "center", color: "#0B6E49", fontWeight: "800", textDecoration: "none" }}>
                    {"Aktifkan lagi"}
                  </DcLink>
                </div>
              </>
            ) : null}
          </div>
          {" "}
        </div>
        {" "}
      </Screen>
    );
  }
}
