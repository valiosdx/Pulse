// Generated from the design artboard Bantuan.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Bantuan.css';

export default class Bantuan extends DCLogic {
  state = { o: 0 };
  renderVals() {
    const L = [['Terlewat semalam, harus mulai dari awal?', 'Tidak. Lanjutkan besok. Tanggal tuntas ikut bergeser.'],
      ['Boleh didengar sampai tertidur?', 'Boleh. Malam itu tetap dihitung bila audio diputar sampai akhir.'],
      ['Satu akun bisa dipakai di berapa HP?', 'Tiga HP. Atur lewat Akun, lalu Perangkat.'],
      ['Kenapa tidak boleh didengar sambil berkendara?', 'Audio mengajak tubuh rileks dan bisa membuat mengantuk. Dengarkan di tempat yang aman.'],
      ['Sudah bayar, tapi program belum terbuka?', 'Tunggu sebentar, lalu ketuk Cek status pembayaran. Bila masih belum, kirim bukti bayar lewat WhatsApp.']];
    return { faq: L.map(([q, a], i) => { const b = this.state.o === i; return { q, a, buka: b, tukar: () => this.setState({ o: b ? -1 : i }),
      ikon: { flex: 'none', width: 28, height: 28, borderRadius: 14, background: '#E2ECE3', color: '#0B6E49', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 20, transform: b ? 'rotate(45deg)' : 'none', transition: 'transform .2s' } }; }) };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Bantuan" title="Bantuan" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 110px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="Akun.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Akun"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "4px 20px 36px" }}>
            <h1 style={{ margin: "0px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Ada yang bisa kami bantu?"}
            </h1>
            <label style={{ marginTop: "18px", display: "flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 16px", borderRadius: "26px", background: "#FFFFFF", border: "1px solid #D5DED6", color: "#4E6158" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ display: "block", flex: "none" }}>
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                {"Cari bantuan"}
              </span>
              <input type="search" placeholder="Tulis pertanyaan Anda" style={{ flex: "1", minWidth: "0", border: "0", outline: "none", background: "transparent", color: "#13261E", fontSize: "16px" }} />
            </label>
            <div style={{ marginTop: "18px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
              <DcLink href="BantuanAkun.dc.html" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "14px", minHeight: "104px", padding: "16px", borderRadius: "20px", border: "0", background: "#E9E5F4", color: "#13261E", textAlign: "left", fontWeight: "800", fontSize: "15px", textDecoration: "none", boxSizing: "border-box" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#5D4E96" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                {"Akun dan masuk"}
              </DcLink>
              <DcLink href="BantuanBayar.dc.html" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "14px", minHeight: "104px", padding: "16px", borderRadius: "20px", border: "0", background: "#F6E1DD", color: "#13261E", textAlign: "left", fontWeight: "800", fontSize: "15px", textDecoration: "none", boxSizing: "border-box" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#A84A38" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <path d="M2 10h20" />
                </svg>
                {"Pembayaran"}
              </DcLink>
              <DcLink href="BantuanAudio.dc.html" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "14px", minHeight: "104px", padding: "16px", borderRadius: "20px", border: "0", background: "#DDEAF2", color: "#13261E", textAlign: "left", fontWeight: "800", fontSize: "15px", textDecoration: "none", boxSizing: "border-box" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#22406E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
                </svg>
                {"Audio dan pemutar"}
              </DcLink>
              <DcLink href="BantuanMitra.dc.html" style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "14px", minHeight: "104px", padding: "16px", borderRadius: "20px", border: "0", background: "#F7EFD9", color: "#13261E", textAlign: "left", fontWeight: "800", fontSize: "15px", textDecoration: "none", boxSizing: "border-box" }}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#8A6412" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
                  <path d="M12 22V12" />
                  <path d="M12 14c-4 0-7-3-7-8 4 0 7 3 7 8Z" />
                  <path d="M12 12c0-4 3-7 7-7 0 4-3 7-7 7Z" />
                </svg>
                {"Mitra Mashraf"}
              </DcLink>
            </div>
            <h2 style={{ margin: "30px 0 2px", fontSize: "18px", fontWeight: "800" }}>
              {"Sering ditanyakan"}
            </h2>
            <ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
              {(__v.faq || []).map((f, $index) => (
                <React.Fragment key={$index}>
                  <li style={{ borderBottom: "1px solid #D5DED6" }}>
                    <button aria-expanded={f?.buka} onClick={f?.tukar} style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", minHeight: "64px", padding: "8px 0", border: "0", background: "none", color: "#13261E", textAlign: "left", fontWeight: "700", fontSize: "16px" }}>
                      <span style={{ flex: "1" }}>
                        {f?.q}
                      </span>
                      <span style={f?.ikon}>
                        {"+"}
                      </span>
                    </button>
                    {f?.buka ? (
                      <>
                        <p style={{ margin: "0 0 16px", color: "#4E6158" }}>
                          {f?.a}
                        </p>
                      </>
                    ) : null}
                  </li>
                </React.Fragment>
              ))}
            </ul>
          </div>
          {" "}
        </div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 20px 26px", background: "#F2F5F0", borderTop: "1px solid #D5DED6" }}>
          <DcLink href="ChatBantuan.dc.html" style={{ width: "100%", minHeight: "56px", borderRadius: "28px", border: "0", background: "#0B6E49", color: "#FFFFFF", fontWeight: "800", fontSize: "17px", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", boxSizing: "border-box" }}>
            {"Chat dengan tim Mashraf"}
          </DcLink>
        </div>
        {" "}
      </Screen>
    );
  }
}
