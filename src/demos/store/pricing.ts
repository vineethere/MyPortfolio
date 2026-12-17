import type { Product } from './data';

export type Offers = { exchange: boolean; bank: boolean };

export const EXCHANGE_OFF = 3000;
export const BANK_RATE = 0.1;
export const BANK_CAP = 1500;
export const EMI_MONTHS = 12;

/** Final price for one phone, storage option and set of offers. Never below zero. */
export function priceFor(product: Product, storageIndex: number, offers: Offers) {
  const base = product.price + (product.storage[storageIndex]?.extra ?? 0);
  const exchange = offers.exchange ? Math.min(EXCHANGE_OFF, base) : 0;
  const afterExchange = base - exchange;
  const bank = offers.bank ? Math.min(Math.round(afterExchange * BANK_RATE), BANK_CAP) : 0;
  const final = afterExchange - bank;
  const mrp = product.mrp + (product.storage[storageIndex]?.extra ?? 0);
  return { base, exchange, bank, final, mrp, saved: mrp - final, emi: Math.ceil(final / EMI_MONTHS) };
}

export const rupees = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
