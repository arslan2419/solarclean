import type { MockListState } from '@/src/types';

const DEFAULT_DELAY_MS = 450;

export function delay(ms = DEFAULT_DELAY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function withMockState<T>(
  state: MockListState,
  data: T,
  emptyValue: T,
  errorMessage = 'Something went wrong. Pull to retry.'
): Promise<T> {
  await delay();
  if (state === 'loading') {
    // Keep hanging briefly so callers can show skeleton before success override
    await delay(800);
  }
  if (state === 'error') {
    throw new Error(errorMessage);
  }
  if (state === 'empty') {
    return emptyValue;
  }
  return data;
}

export function formatCurrency(amount: number): string {
  return `Rs ${amount.toLocaleString('en-PK')}`;
}

export function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

export function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-PK', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function titleCase(value: string): string {
  return value
    .replace(/_/g, ' ')
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (c) => c.toUpperCase())
    .trim();
}
