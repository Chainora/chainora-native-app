# Components Agent Guide

## Scope
Reusable UI components.

## Prompt Update Rule
After prompts that modify this folder, update this file with changed components and impacted screens.

## Fast Navigation
- UI primitives and shared dialogs live here.
- Prefer localized text via locale keys.

## Recent Changes
- `ui/NfcIcon`: redrawn as the contactless symbol (three right-facing arcs).
- `ui/PinInput`: hero accepts `'nfc'` (now the default) to render `NfcIcon`; the `screen` variant scrolls its body with the CTA pinned below, and uses the compact keypad and hero on windows shorter than 860dp. Impacted screens: ActivatePin, LoginPin, ScanCard, EcdhBackup, WalletRelayRequest.

## Verify
- yarn -s tsc --noEmit
- Check affected screens for visual regressions.
