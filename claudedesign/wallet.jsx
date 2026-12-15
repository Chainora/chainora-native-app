/* global React, ReactDOM, IOSDevice */
const { useState, useEffect, useMemo } = React;

// --- Icons (stroke-based) ---
const Icon = ({ d, size = 18, fill = "none", stroke = "currentColor", sw = 1.8, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
       strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {d ? <path d={d} /> : children}
  </svg>
);

const I = {
  Settings: (p) => <Icon {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06A2 2 0 1 1 4.27 16.94l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></Icon>,
  Search: (p) => <Icon {...p}><circle cx="11" cy="11" r="7"/><path d="m21 21-4.35-4.35"/></Icon>,
  Scan: (p) => <Icon {...p}><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M3 12h18"/></Icon>,
  Copy: (p) => <Icon {...p}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></Icon>,
  Chevron: (p) => <Icon {...p}><path d="m9 18 6-6-6-6"/></Icon>,
  Down: (p) => <Icon {...p}><path d="m6 9 6 6 6-6"/></Icon>,
  ArrowUpRight: (p) => <Icon {...p}><path d="M7 17 17 7"/><path d="M7 7h10v10"/></Icon>,
  ArrowDown: (p) => <Icon {...p}><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></Icon>,
  Swap: (p) => <Icon {...p}><path d="M7 10h13"/><path d="m16 6 4 4-4 4"/><path d="M17 14H4"/><path d="m8 18-4-4 4-4"/></Icon>,
  Plus: (p) => <Icon {...p}><path d="M12 5v14"/><path d="M5 12h14"/></Icon>,
  History: (p) => <Icon {...p}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></Icon>,
  Sliders: (p) => <Icon {...p}><path d="M4 6h10"/><path d="M18 6h2"/><path d="M4 12h6"/><path d="M14 12h6"/><path d="M4 18h14"/><circle cx="16" cy="6" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="20" cy="18" r="2"/></Icon>,
  Home: (p) => <Icon {...p}><path d="m3 11 9-8 9 8"/><path d="M5 10v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V10"/></Icon>,
  Trend: (p) => <Icon {...p}><path d="m3 17 6-6 4 4 8-8"/><path d="M14 7h7v7"/></Icon>,
  Gift: (p) => <Icon {...p}><path d="M20 12v10H4V12"/><path d="M2 7h20v5H2z"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z"/></Icon>,
  Compass: (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5.5-5.5 2 2-5.5z"/></Icon>,
  Refresh: (p) => <Icon {...p}><path d="M3 12a9 9 0 0 1 15.5-6.3L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16"/><path d="M3 21v-5h5"/></Icon>,
};

const tokensDefault = [
  { sym: "BTC",  cls: "btc",  name: "Bitcoin",        price: 77762.98, chg: -0.64, bal: 0.001439, usd: 111.90, glyph: "₿" },
  { sym: "BNB",  cls: "bnb",  name: "BNB Smart Chain", price: 634.70,  chg: -1.33, bal: 0.072958, usd: 46.30,  glyph: "B" },
  { sym: "SOL",  cls: "sol",  name: "Solana",          price: 86.02,   chg: -2.70, bal: 0.532024, usd: 45.76,  glyph: "◎" },
  { sym: "ETH",  cls: "eth",  name: "Ethereum",        price: 2331.38, chg: -2.87, bal: 0.016587, usd: 38.67,  glyph: "Ξ" },
  { sym: "USDC", cls: "usdc", name: "USD Coin",        price: 1.00,    chg:  0.01, bal: 12.40,    usd: 12.40,  glyph: "$" },
  { sym: "XRP",  cls: "xrp",  name: "XRP",             price: 0.61,    chg: -0.21, bal: 0.999541, usd: 0.61,   glyph: "✕" },
];

const fmt = (n, dp = 2) => n.toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp });
const fmtBal = (n) => {
  if (n >= 100) return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (n >= 1) return n.toLocaleString("en-US", { maximumFractionDigits: 4 });
  return n.toLocaleString("en-US", { maximumFractionDigits: 6 });
};

function WalletScreen({ accent, trend, ccy }) {
  const isUp = trend === "up";
  const total = 244.06;
  const delta = isUp ? 4.12 : 3.79;
  const deltaPct = isUp ? 1.72 : 1.53;
  const ccyLabel = ccy === "vnd" ? "₫" : "$";
  const ccyMult  = ccy === "vnd" ? 25400 : 1;

  return (
    <div className="cw-screen">
      {/* Header */}
      <div className="cw-header">
        <div className="cw-icon-btn"><I.Settings /></div>
        <div className="cw-search">
          <I.Search size={14} />
          <span>Tìm kiếm token, địa chỉ…</span>
        </div>
        <div className="cw-icon-btn"><I.Scan /></div>
      </div>

      {/* Wallet pill */}
      <div className="cw-walletbar">
        <div className="cw-wallet-pill">
          <span className="dot"></span>
          <span>Ví chính</span>
          <span style={{ color: "var(--haze-4)", fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 500 }}>
            0x4a7f…c2e1
          </span>
          <span className="cev"><I.Copy size={9} /></span>
        </div>
      </div>

      {/* Balance */}
      <div className="cw-balance">
        <div className="label">Tổng tài sản</div>
        <div className="value">
          {ccy === "vnd" ? fmt(total * ccyMult, 0) : fmt(total)}
          <span className="unit">{ccyLabel}</span>
        </div>
        <div className={"delta " + (isUp ? "up" : "")}>
          {isUp ? "▲" : "▼"} {ccy === "vnd" ? fmt(delta * ccyMult, 0) : fmt(delta)} {ccyLabel} · {isUp ? "+" : "−"}{deltaPct.toFixed(2)}%
        </div>
      </div>

      {/* Quick actions */}
      <div className="cw-actions">
        <div className="cw-action">
          <div className="ico"><I.ArrowUpRight /></div>
          <div className="lbl">Gửi</div>
        </div>
        <div className="cw-action">
          <div className="ico"><I.ArrowDown /></div>
          <div className="lbl">Nhận</div>
        </div>
        <div className="cw-action primary">
          <div className="ico"><I.Swap /></div>
          <div className="lbl">Hoán đổi</div>
        </div>
        <div className="cw-action">
          <div className="ico"><I.Plus /></div>
          <div className="lbl">Mua</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="cw-tabs">
        <div className="cw-tab on">Tiền mã hoá</div>
        <div className="cw-tab">Danh mục</div>
        <div className="spring"></div>
        <div className="tab-ico"><I.History size={15} /></div>
        <div className="tab-ico"><I.Sliders size={15} /></div>
      </div>

      {/* Token list */}
      <div className="cw-list">
        {tokensDefault.map((t, i) => {
          const isDown = t.chg < 0;
          return (
            <React.Fragment key={t.sym}>
              <div className="cw-token">
                <div className={"coin " + t.cls}>{t.glyph}</div>
                <div className="info">
                  <div className="row1">
                    <span>{t.sym}</span>
                    <span className="name">{t.name}</span>
                  </div>
                  <div className="row2">
                    <span>{fmt(t.price, t.price < 10 ? 2 : 2)} $</span>
                    <span className={"chg " + (isDown ? "down" : "up")}>
                      {isDown ? "" : "+"}{t.chg.toFixed(2)}%
                    </span>
                  </div>
                </div>
                <div className="right">
                  <div className="bal">{fmtBal(t.bal)}</div>
                  <div className="usd">{fmt(t.usd)} $</div>
                </div>
              </div>
              {i < tokensDefault.length - 1 && <div className="cw-divider"></div>}
            </React.Fragment>
          );
        })}
      </div>

      {/* Bottom nav */}
      <div className="cw-bottomnav">
        <div className="cw-bottomnav-inner">
          <div className="cw-nav-item on">
            <div className="ni-ico"><I.Home /></div>
            <div className="ni-lbl">Trang chủ</div>
          </div>
          <div className="cw-nav-item">
            <div className="ni-ico"><I.Trend /></div>
            <div className="ni-lbl">Thịnh hành</div>
          </div>
          <div className="cw-nav-item swap">
            <div className="ni-ico"><I.Swap size={22} /></div>
            <div className="ni-lbl">Giao dịch</div>
          </div>
          <div className="cw-nav-item">
            <div className="ni-ico"><I.Gift /></div>
            <div className="ni-lbl">Phần thưởng</div>
          </div>
          <div className="cw-nav-item">
            <div className="ni-ico"><I.Compass /></div>
            <div className="ni-lbl">Khám phá</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Edit mode / Tweaks wiring ---
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "signal",
  "trend": "down",
  "ccy": "usd"
}/*EDITMODE-END*/;

function App() {
  const [cfg, setCfg] = useState(TWEAK_DEFAULTS);
  const [editOn, setEditOn] = useState(false);

  useEffect(() => {
    const onMsg = (e) => {
      const d = e.data || {};
      if (d.type === "__activate_edit_mode") setEditOn(true);
      if (d.type === "__deactivate_edit_mode") setEditOn(false);
    };
    window.addEventListener("message", onMsg);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", onMsg);
  }, []);

  useEffect(() => {
    const panel = document.getElementById("twpanel");
    if (panel) panel.classList.toggle("on", editOn);
  }, [editOn]);

  useEffect(() => {
    const panel = document.getElementById("twpanel");
    if (!panel) return;
    panel.querySelectorAll(".tw-opts").forEach(group => {
      const key = group.getAttribute("data-tw");
      group.querySelectorAll("button").forEach(btn => {
        btn.classList.toggle("on", btn.getAttribute("data-v") === cfg[key]);
      });
    });
    const handler = (e) => {
      const btn = e.target.closest("button[data-v]");
      if (!btn) return;
      const group = btn.closest(".tw-opts");
      const key = group.getAttribute("data-tw");
      const v = btn.getAttribute("data-v");
      setCfg(prev => {
        const next = { ...prev, [key]: v };
        window.parent.postMessage({ type: "__edit_mode_set_keys", edits: { [key]: v } }, "*");
        return next;
      });
    };
    panel.addEventListener("click", handler);
    return () => panel.removeEventListener("click", handler);
  }, [cfg, editOn]);

  // Accent override via CSS var
  useEffect(() => {
    const map = {
      signal: "#2897ff",
      arc: "#22d3ee",
      ok: "#10b981",
    };
    document.documentElement.style.setProperty("--signal-400", map[cfg.accent] || "#2897ff");
    document.documentElement.style.setProperty("--signal-300", cfg.accent === "ok" ? "#6ee7b7" : cfg.accent === "arc" ? "#5fe7ff" : "#4fb4ff");
  }, [cfg.accent]);

  return (
    <IOSDevice width={393} height={852} dark={true}>
      <WalletScreen {...cfg} />
    </IOSDevice>
  );
}

ReactDOM.createRoot(document.getElementById("device-mount")).render(<App />);

// ============ QR Scanner Screen ============
function QRScreen() {
  return (
    <div className="cw-qr-screen">
      <div className="qr-camera"></div>

      <div className="qr-top">
        <div className="qr-close"><span style={{ display: "inline-flex", transform: "rotate(180deg)" }}><I.Chevron size={16} /></span></div>
        <div className="qr-title">Quét mã QR</div>
        <div className="qr-flash">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>
        </div>
      </div>

      <div className="qr-frame">
        <div className="qr-sample"><i></i></div>
        <div className="qr-corner tl"></div>
        <div className="qr-corner tr"></div>
        <div className="qr-corner bl"></div>
        <div className="qr-corner br"></div>
        <div className="qr-laser"></div>
      </div>

      <div className="qr-frame-hint">
        <div className="prim">Đưa mã QR vào khung</div>
        <div>Tự động nhận diện thẻ Chainora, địa chỉ ví hoặc phiên WalletConnect.</div>
      </div>

      <div className="qr-sheet">
        <div className="flag"><span className="d"></span>Đang quét</div>
        <h3>Hệ thống đang phân tích mã…</h3>
        <div className="sub">Chainora tự nhận diện loại QR — thẻ vật lý, địa chỉ ví, hoặc <b style={{ fontFamily: "var(--font-mono)", color: "var(--haze-1)", fontWeight: 500 }}>wc:</b> URI — và mở luồng xử lý tương ứng.</div>
        <div className="acts">
          <button className="qr-btn"><I.Copy size={14} /> Dán URI</button>
          <button className="qr-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg> Từ thư viện</button>
        </div>
      </div>
    </div>
  );
}

function QRApp() {
  return (
    <IOSDevice width={393} height={852} dark={true}>
      <QRScreen />
    </IOSDevice>
  );
}

const qrMount = document.getElementById("device-mount-qr");
if (qrMount) ReactDOM.createRoot(qrMount).render(<QRApp />);
