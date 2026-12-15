# Utils Agent Guide

## Scope

Generic utility helpers and pure functions.

## Prompt Update Rule

After utils changes, update this file with touched helpers and downstream usage notes.

## Fast Navigation

- Prefer pure, testable helpers with clear input/output behavior.
- `evmQr.ts` builds/parses EIP-681 receive QR payloads and normalizes EVM addresses; parsing also reads the EIP-681 `value` (wei) into `amount` in ether units.

## Verify

- yarn -s tsc --noEmit
- Validate all call sites impacted by changed utility behavior.

## Recent Helper Changes

- `sendFlowUtils.ts` exposes wei-based fee/total format helpers (`estimateFeeWei`, `formatNativeWei`, `formatNativeWeiExact`) for asset-aware send review totals.
