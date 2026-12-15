/* global React, ReactDOM, IOSDevice, WelcomeScreen, ActivatePinScreen, LoginPinScreen, SettingsScreen, ScanDialogScreen, SendDialogScreen, WalletDetailsDialogScreen */

const FrameWrap = ({ children }) => (
  <IOSDevice width={393} height={852} dark={true}>{children}</IOSDevice>
);

[
  ["device-mount-welcome",     WelcomeScreen],
  ["device-mount-activate",    ActivatePinScreen],
  ["device-mount-login",       LoginPinScreen],
  ["device-mount-settings",    SettingsScreen],
  ["device-mount-scan-dlg",    ScanDialogScreen],
  ["device-mount-send-dlg",    SendDialogScreen],
  ["device-mount-details-dlg", WalletDetailsDialogScreen],
].forEach(([id, Comp]) => {
  const el = document.getElementById(id);
  if (el) ReactDOM.createRoot(el).render(<FrameWrap><Comp /></FrameWrap>);
});
