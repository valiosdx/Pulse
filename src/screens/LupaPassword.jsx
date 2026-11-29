// Generated from the design artboard LupaPassword.dc.html by tools/dc2react.py.
// Edit the design and run the converter again, or edit here and keep it.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './LupaPassword.css';

export default class LupaPassword extends DCLogic {
  state = { sent: false, n: 0 };
  componentWillUnmount() { clearInterval(this.t); }
  mulai() {
    clearInterval(this.t);
    this.setState({ sent: true, n: 60 });
    this.t = setInterval(() => { const n = this.state.n - 1; this.setState({ n: Math.max(0, n) }); if (n <= 0) clearInterval(this.t); }, 1000);
  }
  renderVals() {
    const s = this.state, w = s.n > 0;
    return {
      belum: !s.sent, sudah: s.sent, tunggu: w,
      kirim: () => this.mulai(), ulang: () => this.mulai(),
      teksUlang: w ? 'Kirim ulang dalam ' + s.n + ' detik' : 'Kirim ulang',
      gUlang: { marginTop: 22, width: '100%', minHeight: 52, borderRadius: 26, border: '1.5px solid ' + (w ? '#C9D5CB' : '#0B6E49'), background: 'transparent', color: w ? '#6B7C73' : '#0B6E49', fontWeight: 800, fontSize: 16 }
    };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="LupaPassword" title="Lupa password" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", inset: "0 0 0px 0", overflowY: "auto", scrollbarWidth: "none" }}>
          {" "}
          <div style={{ padding: "4px 12px 0" }}>
            <DcLink href="Masuk.dc.html" style={{ display: "inline-flex", alignItems: "center", gap: "6px", minHeight: "48px", paddingRight: "12px", color: "#13261E", textDecoration: "none", fontWeight: "700", fontSize: "15px" }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>
                {"Kembali"}
              </span>
            </DcLink>
          </div>
          <div style={{ padding: "8px 20px 36px" }}>
            <svg role="img" aria-label="Amplop di bawah bulan sabit" viewBox="0 0 350 170" width="100%" style={{ display: "block", borderRadius: "28px" }}>
              <rect width="350" height="170" fill="#E6F0E2" />
              <circle cx="276" cy="48" r="22" fill="#F6E7B8" />
              <circle cx="285" cy="42" r="19" fill="#E6F0E2" />
              <rect y="140" width="350" height="30" fill="#C4DCC3" />
              <rect x="115" y="62" width="120" height="80" rx="10" fill="#FFFFFF" stroke="#0B6E49" strokeWidth="3" />
              <path d="M117 66 L175 108 L233 66" fill="none" stroke="#0B6E49" strokeWidth="3" strokeLinejoin="round" />
              <circle cx="175" cy="108" r="9" fill="#B8862B" />
            </svg>
            {__v.belum ? (
              <>
                <div>
                  <h1 style={{ margin: "22px 0 0", fontSize: "30px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
                    {"Lupa password?"}
                  </h1>
                  <p style={{ margin: "8px 0 0", color: "#4E6158", fontSize: "16px" }}>
                    {"Kami kirim tautan ke email Anda."}
                  </p>
                  <label style={{ display: "block", marginTop: "22px" }}>
                    <span style={{ display: "block", fontWeight: "700", fontSize: "15px", marginBottom: "8px" }}>
                      {"Email"}
                    </span>
                    <input type="email" autoComplete="email" placeholder="nama@email.com" style={{ width: "100%", boxSizing: "border-box", minHeight: "56px", padding: "0 18px", borderRadius: "16px", border: "1px solid #C9D5CB", background: "#FFFFFF", color: "#13261E", fontSize: "16px" }} />
                  </label>
                  <button onClick={__v.kirim} style={{ marginTop: "22px", width: "100%", minHeight: "56px", borderRadius: "28px", border: "0", background: "#0B6E49", color: "#FFFFFF", fontWeight: "800", fontSize: "17px" }}>
                    {"Kirim tautan"}
                  </button>
                </div>
              </>
            ) : null}
            {__v.sudah ? (
              <>
                <div>
                  <h1 style={{ margin: "22px 0 0", fontSize: "30px", lineHeight: "1.15", fontWeight: "800", letterSpacing: "-.02em" }}>
                    {"Cek email Anda"}
                  </h1>
                  <p style={{ margin: "8px 0 0", color: "#4E6158", fontSize: "16px" }}>
                    {"Tautan sudah kami kirim ke "}
                    <span style={{ color: "#13261E", fontWeight: "700" }}>
                      {"faris@email.com"}
                    </span>
                    {". Cek juga folder Spam."}
                  </p>
                  <button onClick={__v.ulang} disabled={__v.tunggu} style={__v.gUlang}>
                    {__v.teksUlang}
                  </button>
                  <div style={{ marginTop: "12px" }}>
                    <DcLink href="Masuk.dc.html" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "28px", background: "#0B6E49", color: "#FFFFFF", textDecoration: "none", fontWeight: "800", fontSize: "17px" }}>
                      {"Kembali ke Masuk"}
                    </DcLink>
                  </div>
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
