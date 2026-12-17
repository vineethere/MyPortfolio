// A fake serviceability API with network delay, cancellation and a failure mode.
export type Serviceability = { serviceable: boolean; city: string };

const AREAS: [prefix: string, city: string][] = [
  ['400', 'Mumbai'],
  ['410', 'Navi Mumbai'],
  ['411', 'Pune'],
  ['560', 'Bengaluru'],
];

export function checkServiceability(pincode: string, signal?: AbortSignal): Promise<Serviceability> {
  return new Promise((resolve, reject) => {
    const t = window.setTimeout(() => {
      if (pincode.startsWith('999')) return reject(new Error('The service did not respond.'));
      const area = AREAS.find(([prefix]) => pincode.startsWith(prefix));
      resolve(area ? { serviceable: true, city: area[1] } : { serviceable: false, city: '' });
    }, 650);
    signal?.addEventListener('abort', () => {
      window.clearTimeout(t);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}

export const SLOTS = ['9 am – 12 pm', '12 pm – 3 pm', '3 pm – 6 pm'] as const;

/** The next `count` days starting tomorrow. */
export function nextDays(count = 6, from = new Date()) {
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(from);
    d.setDate(d.getDate() + i + 1);
    return d;
  });
}

/** Deterministic availability so the demo looks the same on every visit. */
export const isSlotFull = (day: Date, slotIndex: number) => (day.getDate() + slotIndex * 2) % 5 === 0;
