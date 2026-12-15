/* global React, IOSDevice, I */

// ========== Welcome Screen ==========
window.WelcomeScreen = function WelcomeScreen() {
  return (
    <div className="cw-welcome">
      <div className="cw-welcome-bg"></div>
      <div className="cw-welcome-body">
        <div className="cw-hero-card">
          <div className="cw-hero-card-inner">
            <div className="cw-hero-chip"></div>
            <div className="cw-hero-brand">
              <div className="cw-hero-brand-mark"></div>
              <div className="cw-hero-brand-name">CHAINORA</div>
            </div>
            <div className="cw-hero-addr">0x4a7f · · · c2e1</div>
            <div className="cw-hero-waves">
              <div></div><div></div><div></div>
            </div>
            <div className="cw-hero-shine"></div>
          </div>
          <div className="cw-hero-card-shadow"></div>
        </div>

        <div className="cw-hero-text">
          <div className="cw-hero-tag">Ví phi tập trung · Chainora card</div>
          <h1 className="cw-hero-title">Ví <em>on-chain</em>,<br/>chạm thẻ là ký.</h1>
          <p className="cw-hero-sub">Quản lý token, xác thực giao dịch qua thẻ vật lý. Không mnemonic — khoá nằm trong thẻ của bạn.</p>
        </div>
      </div>

      <div className="cw-welcome-actions">
        <button className="cw-btn primary">
          Đăng nhập
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
        <button className="cw-btn secondary">Kích hoạt thẻ mới</button>
        <div className="cw-welcome-legal">
          Tiếp tục nghĩa là bạn đồng ý với <u>Điều khoản</u> · <u>Quyền riêng tư</u>
        </div>
      </div>
    </div>
  );
};

// ========== Activate PIN Screen ==========
window.ActivatePinScreen = function ActivatePinScreen() {
  const [step, setStep] = React.useState(1); // 1=create, 2=confirm
  const [pin, setPin] = React.useState("");
  const PIN_LEN = 4;

  const onDigit = (d) => {
    if (pin.length >= PIN_LEN) return;
    setPin(pin + d);
  };
  const onBack = () => setPin(pin.slice(0, -1));
  const onNext = () => {
    if (pin.length !== PIN_LEN) return;
    if (step === 1) { setStep(2); setPin(""); } else { setStep(1); setPin(""); }
  };

  return (
    <div className="cw-pin-screen">
      <div className="cw-pin-topbar">
        <div className="cw-icon-btn" style={{width:32,height:32}}>
          <span style={{display:"inline-flex", transform:"rotate(180deg)"}}><I.Chevron size={14}/></span>
        </div>
        <div style={{flex:1}}></div>
        <div style={{fontFamily:"var(--font-mono)", fontSize:10, color:"var(--haze-4)", letterSpacing:"0.14em"}}>
          BƯỚC {step}/2
        </div>
      </div>

      <div className="cw-pin-steps">
        <div className={"cw-pin-step " + (step >= 1 ? "on" : "")}></div>
        <div className={"cw-pin-step " + (step >= 2 ? "on" : "")}></div>
      </div>

      <div className="cw-pin-header">
        <div className="cw-pin-icon">
          {step === 1 ? (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
          ) : (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m2 12 5 5L22 2"/><path d="m7 12 5 5"/></svg>
          )}
        </div>
        <h2 className="cw-pin-title">
          {step === 1 ? "Tạo mã PIN mới" : "Nhập lại mã PIN"}
        </h2>
        <p className="cw-pin-sub">
          {step === 1
            ? "PIN 4 số bảo vệ ví — kết hợp với thẻ vật lý để xác nhận giao dịch on-chain."
            : "Gõ lại mã vừa tạo để xác nhận. Hệ thống không lưu PIN ngoài thiết bị."}
        </p>
      </div>

      <div className="cw-pin-dots">
        {Array.from({length: PIN_LEN}).map((_, i) => (
          <div key={i} className={"cw-pin-dot " + (i < pin.length ? "on" : "")}></div>
        ))}
      </div>

      <div className="cw-keypad">
        {["1","2","3","4","5","6","7","8","9"].map(n => (
          <button key={n} className="cw-key" onClick={() => onDigit(n)}>{n}</button>
        ))}
        <button className="cw-key ghost" onClick={() => {}}></button>
        <button className="cw-key" onClick={() => onDigit("0")}>0</button>
        <button className="cw-key ghost" onClick={onBack}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 5H9l-7 7 7 7h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"/><path d="m18 9-6 6"/><path d="m12 9 6 6"/></svg>
        </button>
      </div>

      <div className="cw-pin-footer">
        <div className="cw-secnote">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          <span>Dữ liệu PIN mã hoá local. Chainora không thể khôi phục hộ bạn.</span>
        </div>
        <button className={"cw-btn primary " + (pin.length === PIN_LEN ? "" : "dis")} onClick={onNext}>
          {step === 1 ? "Tiếp tục" : "Xác nhận · chạm thẻ"}
        </button>
      </div>
    </div>
  );
};

// ========== Login PIN Screen ==========
window.LoginPinScreen = function LoginPinScreen() {
  const [pin, setPin] = React.useState("··");
  const PIN_LEN = 4;
  const filled = pin.length > PIN_LEN ? PIN_LEN : Math.min(2, PIN_LEN);

  return (
    <div className="cw-pin-screen login">
      <div className="cw-pin-topbar">
        <div className="cw-icon-btn" style={{width:32,height:32}}>
          <span style={{display:"inline-flex", transform:"rotate(180deg)"}}><I.Chevron size={14}/></span>
        </div>
        <div style={{flex:1}}></div>
        <div style={{fontSize:11, color:"var(--signal-300)", fontWeight:600, cursor:"pointer"}}>
          Quên PIN?
        </div>
      </div>

      <div className="cw-pin-header" style={{marginTop:24}}>
        <div className="cw-pin-icon nfc">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.55a11 11 0 0 1 14.08 0"/>
            <path d="M1.42 9a16 16 0 0 1 21.16 0"/>
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/>
            <circle cx="12" cy="20" r="1" fill="currentColor"/>
          </svg>
          <div className="cw-pin-icon-ring"></div>
        </div>
        <h2 className="cw-pin-title">Mừng bạn trở lại</h2>
        <p className="cw-pin-sub">Nhập PIN, sau đó chạm thẻ Chainora vào mặt sau máy để mở khoá ví.</p>
      </div>

      <div className="cw-pin-dots" style={{marginBottom:28}}>
        <div className="cw-pin-dot on"></div>
        <div className="cw-pin-dot on"></div>
        <div className="cw-pin-dot"></div>
        <div className="cw-pin-dot"></div>
      </div>

      <div className="cw-keypad">
        {["1","2","3","4","5","6","7","8","9"].map(n => (
          <button key={n} className={"cw-key" + (n === "3" ? " press" : "")}>{n}</button>
        ))}
        <button className="cw-key ghost"></button>
        <button className="cw-key">0</button>
        <button className="cw-key ghost">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 5H9l-7 7 7 7h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z"/><path d="m18 9-6 6"/><path d="m12 9 6 6"/></svg>
        </button>
      </div>

      <div className="cw-pin-footer">
        <button className="cw-btn primary dis">Nhập đủ 4 số để chạm thẻ</button>
      </div>
    </div>
  );
};

// ========== Settings Screen ==========
window.SettingsScreen = function SettingsScreen() {
  const groups = [
    {
      label: "Ví",
      items: [
        { icon: "addr", title: "Địa chỉ ví", sub: "0x4a7f2c…e1f9c2e1", meta: "Chính" },
        { icon: "card", title: "Thẻ Chainora", sub: "Đã liên kết · serial CN-8821", meta: "Active" },
        { icon: "net",  title: "Mạng mặc định", sub: "Ethereum · BSC · Solana", meta: "3" },
      ],
    },
    {
      label: "Bảo mật",
      items: [
        { icon: "pin", title: "Đổi PIN", sub: "Cập nhật mã 4 số bảo vệ ví" },
        { icon: "bio", title: "Sinh trắc", sub: "Face ID để mở nhanh", toggle: true, on: true },
        { icon: "bak", title: "Sao lưu khoá ECDH", sub: "Xuất khoá khôi phục mã hoá" },
      ],
    },
    {
      label: "Hiển thị",
      items: [
        { icon: "lang", title: "Ngôn ngữ", sub: "Tiếng Việt", meta: "VI" },
        { icon: "cur",  title: "Tiền tệ", sub: "Quy đổi hiển thị", meta: "USD" },
        { icon: "the",  title: "Giao diện", sub: "Tối", meta: "Dark" },
      ],
    },
    {
      label: "Hệ thống",
      items: [
        { icon: "cache", title: "Xoá bộ nhớ đệm", sub: "Dọn lịch sử hoạt động", danger: "soft" },
        { icon: "out",   title: "Đăng xuất", sub: "Xoá phiên trên thiết bị này", danger: true },
      ],
    },
  ];

  const GlyphMap = {
    addr: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    card: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/></svg>,
    net: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg>,
    pin: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg>,
    bio: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12a10 10 0 0 1 14-9"/><path d="M22 12a10 10 0 0 1-14 9"/><path d="M7 19a11 11 0 0 0 10-17"/><path d="M12 22V8"/></svg>,
    bak: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9"/><path d="M21 3v6h-6"/><path d="M12 7v5l3 2"/></svg>,
    lang: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h7"/><path d="M9 3v2c0 5-3 7-6 7"/><path d="M4 9c0 5 4 6 7 6"/><path d="M13 21 18 9l5 12"/><path d="M15 17h6"/></svg>,
    cur: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    the: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>,
    cache: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/></svg>,
    out: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>,
  };

  return (
    <div className="cw-settings">
      <div className="cw-settings-top">
        <div className="cw-icon-btn" style={{width:32,height:32}}>
          <span style={{display:"inline-flex", transform:"rotate(180deg)"}}><I.Chevron size={14}/></span>
        </div>
        <div className="cw-settings-title">Cài đặt</div>
        <div className="cw-icon-btn" style={{width:32,height:32}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>
        </div>
      </div>

      <div className="cw-settings-list">
        {/* profile card */}
        <div className="cw-profile-card">
          <div className="cw-profile-avatar">
            <div className="cw-profile-avatar-grad"></div>
            <div className="cw-profile-avatar-dot"></div>
          </div>
          <div className="cw-profile-text">
            <div className="cw-profile-name">Ví chính</div>
            <div className="cw-profile-addr">0x4a7f2c…e1f9c2e1</div>
          </div>
          <div className="cw-profile-status">
            <span className="d"></span>
            Online
          </div>
        </div>

        {groups.map(g => (
          <div key={g.label} className="cw-settings-group">
            <div className="cw-settings-grouplabel">{g.label}</div>
            <div className="cw-settings-card">
              {g.items.map((it, idx) => (
                <div key={it.title} className={"cw-settings-row " + (it.danger === true ? "danger" : "") + (it.danger === "soft" ? " danger-soft" : "")}>
                  <div className={"cw-settings-ico " + (it.danger === true ? "danger" : "")}>
                    {GlyphMap[it.icon]}
                  </div>
                  <div className="cw-settings-textcol">
                    <div className="cw-settings-title-row">{it.title}</div>
                    <div className="cw-settings-sub">{it.sub}</div>
                  </div>
                  {it.toggle ? (
                    <div className={"cw-toggle " + (it.on ? "on" : "")}>
                      <div className="cw-toggle-knob"></div>
                    </div>
                  ) : it.meta ? (
                    <div className="cw-settings-meta">
                      <span>{it.meta}</span>
                      <I.Chevron size={12}/>
                    </div>
                  ) : (
                    <I.Chevron size={14}/>
                  )}
                  {idx < g.items.length - 1 && <div className="cw-settings-rowsep"></div>}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="cw-settings-version">
          Chainora · v1.2.4 (build 2314)
          <br/>
          <span style={{fontFamily:"var(--font-mono)", letterSpacing:"0.06em"}}>iRosca DS v1.0</span>
        </div>
      </div>
    </div>
  );
};
