// Hand-edited screen (owner decisions, November 2026). Based on the design
// artboard ChatBantuan.dc.html. tools/dc2react.py does not overwrite this file.
import React from 'react';
import DCLogic from '../lib/DCLogic.js';
import Screen from '../components/Screen.jsx';
import DcLink from '../components/DcLink.jsx';
import './ChatBantuan.css';

export default class ChatBantuan extends DCLogic {
  state = { pesan: [], ketik: true, sisa: ['Pembayaran', 'Audio', 'Akun', 'Mitra'] };
  componentDidMount() {
    this.t1 = setTimeout(() => this.setState({ ketik: false, pesan: [{ b: 1, t: "Assalamu'alaikum, Faris. Ada yang bisa kami bantu?" }] }), 1100);
  }
  componentWillUnmount() { clearTimeout(this.t1); clearTimeout(this.t2); }
  tanya(k) {
    const J = { Pembayaran: ['Soal pembayaran, jawaban paling sering ada di sini.', 'BantuanBayar.dc.html', 'Bantuan pembayaran'],
      Audio: ['Setiap audio berisi suara terapis dengan latar suara alam, tanpa musik. Pakai earphone.', 'BantuanAudio.dc.html', 'Bantuan audio'],
      Akun: ['Masuk dengan kode email dan batas perangkat ada di sini.', 'BantuanAkun.dc.html', 'Bantuan akun'],
      Mitra: ['Komisi cair sebulan sekali, mulai Rp100.000.', 'BantuanMitra.dc.html', 'Bantuan mitra'] };
    this.setState(s => ({ pesan: s.pesan.concat([{ b: 0, t: k }]), ketik: true, sisa: s.sisa.filter(x => x !== k) }));
    clearTimeout(this.t2);
    this.t2 = setTimeout(() => this.setState(s => ({ ketik: false, pesan: s.pesan.concat([{ b: 1, t: J[k][0], href: J[k][1], lab: J[k][2] }]) })), 1200);
  }
  renderVals() {
    return {
      ketik: this.state.ketik,
      pesan: this.state.pesan.map(m => ({ t: m.t, ada: !!m.href, href: m.href || '', lab: m.lab || '',
        baris: { display: 'flex', justifyContent: m.b ? 'flex-start' : 'flex-end' },
        gelembung: { maxWidth: 280, padding: '12px 16px', borderRadius: m.b ? '20px 20px 20px 6px' : '20px 20px 6px 20px', background: m.b ? '#FFFFFF' : '#0B6E49', color: m.b ? '#13261E' : '#FFFFFF', fontSize: 16, lineHeight: 1.45, boxShadow: m.b ? '0 1px 2px rgba(19,38,30,.08)' : 'none' } })),
      pilihan: this.state.sisa.map(t => ({ t, pilih: () => this.tanya(t) }))
    };
  }

  render() {
    const __v = this.renderVals() || {};
    return (
      <Screen name="ChatBantuan" title="Chat bantuan" style={{ position: "relative", overflow: "hidden", background: "#F2F5F0", color: "#13261E", fontFamily: "'Plus Jakarta Sans',system-ui,sans-serif", fontSize: "16px", lineHeight: "1.45" }}>
        {" "}
        <div style={{ position: "absolute", left: "0", right: "0", top: "0", zIndex: "2", background: "#FFFFFF", borderBottom: "1px solid #D5DED6", padding: "4px 12px 8px", display: "flex", alignItems: "center", gap: "6px" }}>
          <DcLink href="Bantuan.dc.html" aria-label="Kembali" style={{ width: "44px", height: "48px", display: "flex", alignItems: "center", justifyContent: "center", color: "#13261E" }}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none" }}>
              <path d="m15 18-6-6 6-6" />
            </svg>
          </DcLink>
          <span style={{ flex: "none", width: "36px", height: "36px", borderRadius: "18px", background: "#0A2A1E", overflow: "hidden", position: "relative" }}>
            <svg aria-hidden="true" viewBox="0 0 120 140" width="36" height="42" style={{ position: "absolute", left: "0", top: "-2px" }}>
              <g transform="translate(0 6) scale(1)">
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
            </svg>
          </span>
          <span style={{ marginLeft: "6px" }}>
            <span style={{ display: "block", fontWeight: "800" }}>
              {"Tim Mashraf"}
            </span>
            <span style={{ display: "block", color: "#4E6158", fontSize: "13px" }}>
              {"Bantuan"}
            </span>
          </span>
        </div>
        <div style={{ position: "absolute", inset: "66px 0 92px 0", overflowY: "auto", scrollbarWidth: "none", padding: "16px 16px 8px", display: "flex", flexDirection: "column", gap: "10px" }}>
          {(__v.pesan || []).map((m, $index) => (
            <React.Fragment key={$index}>
              <div className="naik" style={m?.baris}>
                <div style={m?.gelembung}>
                  {m?.t}
                  {m?.ada ? (
                    <>
                      <DcLink href={m?.href} style={{ marginTop: "10px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", minHeight: "48px", padding: "0 14px", borderRadius: "14px", background: "#E2ECE3", color: "#0B6E49", fontWeight: "800", textDecoration: "none" }}>
                        {m?.lab}
                        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block", flex: "none", color: "#0B6E49" }}>
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </DcLink>
                    </>
                  ) : null}
                </div>
              </div>
            </React.Fragment>
          ))}
          {__v.ketik ? (
            <>
              <div style={{ alignSelf: "flex-start", display: "flex", gap: "5px", padding: "14px 16px", borderRadius: "20px 20px 20px 6px", background: "#FFFFFF" }}>
                <span className="titik" />
                <span className="titik" style={{ animationDelay: ".15s" }} />
                <span className="titik" style={{ animationDelay: ".3s" }} />
              </div>
            </>
          ) : null}
        </div>
        <div style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "10px 12px 22px", background: "#F2F5F0", borderTop: "1px solid #D5DED6" }}>
          <div style={{ display: "flex", gap: "8px", overflowX: "auto", scrollbarWidth: "none" }}>
            {(__v.pilihan || []).map((c, $index) => (
              <React.Fragment key={$index}>
                <button onClick={c?.pilih} style={{ flex: "none", minHeight: "44px", padding: "0 16px", borderRadius: "22px", border: "1.5px solid #0B6E49", background: "#FFFFFF", color: "#0B6E49", fontWeight: "800", fontSize: "15px" }}>
                  {c?.t}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
        {" "}
      </Screen>
    );
  }
}
