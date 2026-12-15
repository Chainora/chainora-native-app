import { formatEther, getAddress } from 'viem';

export type ReceiveQrPayload = {
  address: string;
  chainId?: number;
  // Native amount from the EIP-681 `value` parameter (wei), formatted in ether units.
  amount?: string;
};

const EVM_ADDRESS_PATTERN = '0x[a-fA-F0-9]{40}';
const PLAIN_ADDRESS_REGEX = new RegExp(`^${EVM_ADDRESS_PATTERN}$`);
const RECEIVE_URI_REGEX = new RegExp(
  `^ethereum:(?:pay-)?(${EVM_ADDRESS_PATTERN})(?:@(\\d+))?(?:/[^?]*)?(?:\\?(.*))?$`,
  'i',
);

const normalizeChainId = (chainId: number): number => {
  if (!Number.isSafeInteger(chainId) || chainId <= 0) {
    throw new Error('Invalid EVM chain id');
  }

  return chainId;
};

const parseChainId = (value: string | undefined): number | null | undefined => {
  if (value === undefined) {
    return undefined;
  }

  const chainId = Number(value);
  return Number.isSafeInteger(chainId) && chainId > 0 ? chainId : null;
};

// EIP-681 allows `value=2.014e18`; only whole wei amounts are accepted.
const parseValueParam = (query: string | undefined): string | undefined => {
  if (!query) {
    return undefined;
  }

  const raw = query
    .split('&')
    .map(pair => pair.split('='))
    .find(([key]) => key === 'value')?.[1];
  const match = raw ? /^(\d+)(?:\.(\d+))?(?:e(\d+))?$/i.exec(raw) : null;
  if (!match) {
    return undefined;
  }

  const [, whole, fraction = '', exponent = '0'] = match;
  const shift = Number(exponent) - fraction.length;
  if (shift < 0 && /[^0]/.test(fraction.slice(fraction.length + shift))) {
    return undefined;
  }

  const digits = shift >= 0
    ? whole + fraction + '0'.repeat(shift)
    : (whole + fraction).slice(0, shift);
  const wei = BigInt(digits || '0');
  return wei > 0n ? formatEther(wei) : undefined;
};

const toChecksumAddress = (value: string): string | null => {
  try {
    return getAddress(value);
  } catch {
    return null;
  }
};

export const buildReceiveQrUri = (address: string, chainId: number): string => {
  const checksumAddress = getAddress(address.trim());
  return `ethereum:${checksumAddress}@${normalizeChainId(chainId)}`;
};

export const parseReceiveQrPayload = (
  payload: string,
): ReceiveQrPayload | null => {
  const trimmed = payload.trim();
  if (!trimmed) {
    return null;
  }

  if (PLAIN_ADDRESS_REGEX.test(trimmed)) {
    const address = toChecksumAddress(trimmed);
    return address ? { address } : null;
  }

  const match = RECEIVE_URI_REGEX.exec(trimmed);
  if (!match) {
    return null;
  }

  const chainId = parseChainId(match[2]);
  if (chainId === null) {
    return null;
  }

  const address = toChecksumAddress(match[1]);
  if (!address) {
    return null;
  }

  const amount = parseValueParam(match[3]);
  return {
    address,
    ...(chainId === undefined ? {} : { chainId }),
    ...(amount === undefined ? {} : { amount }),
  };
};
