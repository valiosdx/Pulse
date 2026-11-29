// Generated from the design artboard Aksi.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './Aksi.css';

export default class Aksi extends DCLogic {
  state = { selesai: false };
  renderVals() {
    return { belum: !this.state.selesai, selesai: this.state.selesai,
      tandai: () => this.setState({ selesai: true }), batal: () => this.setState({ selesai: false }) };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="Aksi" title="Aksi hari ini" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="Tumbuh.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "8px 20px 40px" }}>
            <p style={{ margin: "0", color: "#7A5A12", fontWeight: "800", fontSize: "15px", display: "flex", alignItems: "center", gap: "6px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" style={{ display: "block", flex: "none" }}>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
              </svg>
              {"Aksi siang ini"}
            </p>
            <h1 style={{ margin: "8px 0 0", fontSize: "28px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
              {"Catat 3 ide konten"}
            </h1>
            <p style={{ margin: "8px 0 0", color: "#4E6158", fontSize: "16px" }}>
              {"Ambil dari pertanyaan yang sering muncul di komentar atau DM."}
            </p>
            <div style={{ marginTop: "14px" }}>
              <label style={{ display: "block", marginTop: "12px" }}>
                <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                  {"Ide 1"}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#F7EFD9", color: "#7A5A12", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {"1"}
                  </span>
                  <input type="text" defaultValue="Mulai konten tanpa tampil wajah" placeholder="Tulis ide" style={{ flex: "1", minWidth: "0", boxSizing: "border-box", minHeight: "52px", padding: "0 16px", borderRadius: "14px", border: "1px solid #D5DED6", background: "#FFFFFF", color: "#13261E", fontSize: "16px" }} />
                </span>
              </label>
              <label style={{ display: "block", marginTop: "12px" }}>
                <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                  {"Ide 2"}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#F7EFD9", color: "#7A5A12", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {"2"}
                  </span>
                  <input type="text" defaultValue="Introvert cocok bikin konten apa?" placeholder="Tulis ide" style={{ flex: "1", minWidth: "0", boxSizing: "border-box", minHeight: "52px", padding: "0 16px", borderRadius: "14px", border: "1px solid #D5DED6", background: "#FFFFFF", color: "#13261E", fontSize: "16px" }} />
                </span>
              </label>
              <label style={{ display: "block", marginTop: "12px" }}>
                <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                  {"Ide 3"}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ flex: "none", width: "30px", height: "30px", borderRadius: "15px", background: "#F7EFD9", color: "#7A5A12", fontWeight: "800", fontSize: "14px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {"3"}
                  </span>
                  <input type="text" placeholder="Tulis ide" style={{ flex: "1", minWidth: "0", boxSizing: "border-box", minHeight: "52px", padding: "0 16px", borderRadius: "14px", border: "1px solid #D5DED6", background: "#FFFFFF", color: "#13261E", fontSize: "16px" }} />
                </span>
              </label>
            </div>
            {__v.belum ? (
              <>
                <button onClick={__v.tandai} style={{ marginTop: "28px", width: "100%", minHeight: "56px", borderRadius: "28px", border: "0", background: "#0B6E49", color: "#FFFFFF", fontWeight: "800", fontSize: "17px" }}>
                  {"Selesai"}
                </button>
              </>
            ) : null}
            {__v.selesai ? (
              <>
                <div role="status" style={{ marginTop: "28px", padding: "18px", borderRadius: "18px", background: "#0B6E49", color: "#FFFFFF", display: "flex", gap: "12px", alignItems: "center" }}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span style={{ fontWeight: "800", fontSize: "17px" }}>
                    {"Aksi hari ini selesai"}
                  </span>
                </div>
                <button onClick={__v.batal} style={{ marginTop: "8px", minHeight: "48px", border: "0", background: "none", color: "#0B6E49", fontWeight: "700" }}>
                  {"Batalkan"}
                </button>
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
