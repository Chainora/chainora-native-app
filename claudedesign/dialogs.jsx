/* global React */

// Shared helpers
const DlgCloseIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
  </svg>
);
const DlgBackIcon = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m15 18-6-6 6-6"/>
  </svg>
);
const DlgCopyIcon = ({ size = 12 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>
  </svg>
);
const DlgCheckIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--status-ok)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5"/>
  </svg>
);
const DlgWalletIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 1 0 0 4h16v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>
  </svg>
);

// ========== ScanDialog ==========
window.ScanDialogScreen = function ScanDialogScreen() {
  return (
    <div className="cw-dlg-host">
      <div className="cw-dlg-ghost"></div>
      <div className="cw-dlg-scrim"></div>
      <div className="cw-dlg scan">
        <div className="dlg-grab"></div>
        <div className="scan-head">
          <div className="title">Chạm thẻ để xác thực</div>
          <div className="close"><DlgCloseIcon size={12}/></div>
        </div>

        <div className="scan-flag">
          <span className="d"></span>
          NFC · secp256k1 signature
        </div>

        <div className="scan-status">Đưa thẻ Chainora lại gần mặt sau điện thoại, giữ yên trong <b>2–3 giây</b> để thẻ ký xác nhận.</div>

        <div className="scan-log">
          <span className="dot"></span>
          <span>stage · waiting for NFC handshake…</span>
        </div>

        <div className="scan-visual">
          <div className="scan-pulse"></div>
          <div className="scan-viewfinder">
            <div className="scan-corner tl"></div>
            <div className="scan-corner tr"></div>
            <div className="scan-corner bl"></div>
            <div className="scan-corner br"></div>
            <div className="beam"></div>
            <div className="card-ico"></div>
            <div className="scan-tip"><b>NFC</b> · đang bắt tín hiệu</div>
          </div>
        </div>

        <div className="scan-actions">
          <button className="dlg-btn primary" disabled>Đang xử lý…</button>
          <button className="dlg-btn ghost">Huỷ</button>
        </div>
      </div>
    </div>
  );
};

// ========== SendTransactionDialog ==========
window.SendDialogScreen = function SendDialogScreen() {
  const [step, setStep] = React.useState(1); // 1=details, 2=review, 3=result

  return (
    <div className="cw-dlg-host">
      <div className="cw-dlg-ghost"></div>
      <div className="cw-dlg-scrim"></div>
      <div className="cw-dlg send">
        <div className="dlg-grab"></div>
        <div className="send-head">
          <div className="back" onClick={() => setStep(Math.max(1, step - 1))}>
            {step === 1 ? <DlgCloseIcon size={12}/> : <DlgBackIcon size={14}/>}
          </div>
          <div className="title">
            {step === 1 && "Gửi ETH"}
            {step === 2 && "Xác nhận giao dịch"}
            {step === 3 && "Đã gửi thành công"}
          </div>
          <div className="send-steps"><b>{step}</b>/3</div>
        </div>

        <div className="send-progress">
          <div className={"bar " + (step >= 1 ? "on" : "")}></div>
          <div className={"bar " + (step >= 2 ? "on" : "")}></div>
          <div className={"bar " + (step >= 3 ? "on" : "")}></div>
        </div>

        {step === 1 && <SendDetails onNext={() => setStep(2)}/>}
        {step === 2 && <SendReview onNext={() => setStep(3)} onBack={() => setStep(1)}/>}
        {step === 3 && <SendResult onDone={() => setStep(1)}/>}
      </div>

      {/* step indicator for canvas viewers */}
      <StepDock step={step} setStep={setStep} />
    </div>
  );
};

function StepDock({ step, setStep }) {
  return (
    <div style={{
      position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)",
      zIndex: 4, display: "inline-flex", gap: 4,
      background: "rgba(10,14,23,0.9)",
      backdropFilter: "blur(10px)",
      padding: 4, borderRadius: "999px",
      border: "1px solid var(--ink-5)",
      fontFamily: "var(--font-mono)", fontSize: 9,
      letterSpacing: "0.14em", textTransform: "uppercase",
    }}>
      {["Details", "Review", "Result"].map((lbl, i) => (
        <div key={lbl}
          onClick={() => setStep(i + 1)}
          style={{
            padding: "4px 10px", borderRadius: 999, cursor: "pointer",
            background: step === i + 1 ? "var(--signal-500)" : "transparent",
            color: step === i + 1 ? "white" : "var(--haze-3)",
          }}>{lbl}</div>
      ))}
    </div>
  );
}

function SendDetails({ onNext }) {
  return (
    <>
      <div className="send-network">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>
        Sepolia Testnet
      </div>

      <div className="send-avail">
        <span className="lbl">Khả dụng</span>
        <span className="val">2.847<em>ETH</em></span>
      </div>

      <div className="send-field">
        <label className="lbl">Địa chỉ người nhận</label>
        <div className="row">
          <input className="inp" defaultValue="0x6B4f5aC8…E31d2a" placeholder="0x…"/>
          <button className="suffix-btn">Dán</button>
        </div>
        <div className="hint">Đã nhận diện · <b>Sepolia</b> · ENS không khả dụng</div>
      </div>

      <div className="send-field">
        <label className="lbl">Số lượng <span>(ETH)</span></label>
        <div className="row">
          <input className="inp big" defaultValue="0.250"/>
          <button className="suffix-btn">Max</button>
        </div>
        <div className="hint">≈ $490.22 · Phí ước tính <b>0.000315 ETH</b></div>
      </div>

      <div className="send-actions">
        <button className="dlg-btn primary" onClick={onNext}>
          Tiếp tục
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
        <button className="dlg-btn ghost">Huỷ</button>
      </div>
    </>
  );
}

function SendReview({ onNext }) {
  const [showGas, setShowGas] = React.useState(false);
  return (
    <>
      <div className="send-review-head">
        <div className="big">0.250<em>ETH</em></div>
        <div className="usd">≈ $490.22</div>
      </div>

      <div className="send-review-card">
        <div className="send-review-row">
          <span className="lbl">Từ</span>
          <span className="val">0x4a7f…c2e1</span>
        </div>
        <div className="send-review-row">
          <span className="lbl">Đến</span>
          <span className="val">0x6B4f5a…E31d2a</span>
        </div>
        <div className="send-review-row">
          <span className="lbl">Mạng</span>
          <span className="val">Sepolia Testnet</span>
        </div>
        <div className="send-review-row">
          <span className="lbl">Phí mạng</span>
          <span className="val">
            0.000315 ETH
            <span className="sub">≈ $0.62 · ~15s</span>
          </span>
        </div>
      </div>

      <div className="send-gas-toggle" onClick={() => setShowGas(!showGas)}>
        <span>{showGas ? "Ẩn tuỳ chỉnh gas" : "Chỉnh phí gas"}</span>
        <span className="hint">{showGas ? "tự động" : "advanced"}</span>
      </div>

      {showGas && (
        <>
          <div className="send-field">
            <label className="lbl">Gas price <span>(Gwei)</span></label>
            <input className="inp" defaultValue="15.00"/>
          </div>
          <div className="send-field">
            <label className="lbl">Gas limit</label>
            <input className="inp" defaultValue="21000"/>
            <div className="hint">Để trống để dùng ước tính tự động.</div>
          </div>
        </>
      )}

      <div className="send-pin-head">Nhập mã PIN để xác nhận</div>
      <div className="send-pin">
        {[1, 2, 3, 4].map((d, i) => (
          <div key={i} className="slot filled">•</div>
        ))}
      </div>

      <div className="send-actions">
        <button className="dlg-btn primary" onClick={onNext}>
          Chạm thẻ để ký
        </button>
        <button className="dlg-btn ghost">Quay lại</button>
      </div>
    </>
  );
}

function SendResult({ onDone }) {
  return (
    <div className="send-result">
      <div className="send-result-icon">
        <DlgCheckIcon size={26}/>
      </div>
      <h3>Giao dịch đã gửi</h3>
      <p>Giao dịch đang được mạng Sepolia xác nhận — bạn sẽ nhận thông báo khi hoàn tất.</p>
      <div className="send-result-card">
        <div className="lbl">Transaction hash</div>
        <div className="hash"><em>0x7a3d</em>8fe9c4b71a02ed5c9f3b827e4a1d6f8c…b419</div>
        <div className="gasmeta">
          <span>Gas · <b>21,000</b> @ <b>15.00</b> Gwei</span>
          <span>Block · <b>~pending</b></span>
        </div>
      </div>
      <button className="dlg-btn primary" onClick={onDone}>Xong</button>
    </div>
  );
}

// Slot reused by send review/scan
// (already styled by .scan-pin .slot)

// ========== WalletDetailsDialog ==========
window.WalletDetailsDialogScreen = function WalletDetailsDialogScreen() {
  return (
    <div className="cw-dlg-host">
      <div className="cw-dlg-ghost"></div>
      <div className="cw-dlg-scrim"></div>
      <div className="cw-dlg details">
        <div className="dlg-grab"></div>

        <div className="details-head">
          <div className="details-icon"><DlgWalletIcon size={24}/></div>
          <h3>Chi tiết ví</h3>
          <div className="sub">Chainora card · slot 01</div>
        </div>

        <div className="details-qr">
          <div className="qr"><i></i></div>
          <div className="txt">
            <h4>Nhận token</h4>
            <p>Quét mã QR hoặc sao chép địa chỉ bên dưới để nhận ETH / ERC-20 trên mạng Sepolia.</p>
          </div>
        </div>

        <div className="details-card">
          <div className="lbl">
            <span>Địa chỉ ví</span>
            <span className="kind">EVM · 0x</span>
          </div>
          <div className="val"><em>0x4a7f</em>b9a3F2c81d05e7 8B3c9DeA1f6f42<em>c2e1</em></div>
          <div className="copy"><DlgCopyIcon size={11}/> Sao chép địa chỉ</div>
        </div>

        <div className="details-card">
          <div className="lbl">
            <span>Public key</span>
            <span className="kind">secp256k1</span>
          </div>
          <div className="val">04a1f8…c47e · 0d93b6…12fa</div>
          <div className="copy"><DlgCopyIcon size={11}/> Sao chép public key</div>
        </div>

        <div className="details-network">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>
          Sepolia Testnet · Chain 11155111
        </div>

        <div className="details-actions">
          <button className="dlg-btn primary">Xong</button>
        </div>
      </div>
    </div>
  );
};
