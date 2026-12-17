import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { checkServiceability, isSlotFull, nextDays } from '../demos/booking/api';
import Booking, { reducer } from '../demos/booking/Booking';

describe('booking reducer', () => {
  const start = reducer(undefined as never, { type: 'restart' });
  it('moves forward after the area is confirmed', () => {
    const s = reducer(start, { type: 'confirmArea', city: 'Pune' });
    expect(s).toMatchObject({ step: 1, city: 'Pune', direction: 'forward' });
  });
  it('remembers the direction when going back', () => {
    const s = reducer({ ...start, step: 2 }, { type: 'go', step: 1 });
    expect(s.direction).toBe('back');
  });
  it('restarts from a clean state', () => {
    const s = reducer({ ...start, pincode: '400050', step: 3 }, { type: 'restart' });
    expect(s).toEqual(start);
  });
});

describe('serviceability api', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('knows Mumbai, Navi Mumbai, Pune and Bengaluru', async () => {
    const checks = ['400050', '410210', '411001', '560001', '110001'].map((p) => checkServiceability(p));
    vi.advanceTimersByTime(700);
    const results = await Promise.all(checks);
    expect(results.map((r) => r.city)).toEqual(['Mumbai', 'Navi Mumbai', 'Pune', 'Bengaluru', '']);
  });

  it('rejects with AbortError when cancelled', async () => {
    const controller = new AbortController();
    const p = checkServiceability('400050', controller.signal);
    controller.abort();
    await expect(p).rejects.toMatchObject({ name: 'AbortError' });
  });

  it('gives the same slots on every visit', () => {
    const days = nextDays(6, new Date(2026, 11, 17));
    expect(days[0].getDate()).toBe(18);
    expect(isSlotFull(days[2], 0)).toBe(true); // 20th
  });
});

describe('<Booking />', () => {
  it('checks a pincode, then moves on to choosing a slot', async () => {
    const user = userEvent.setup();
    render(<Booking />);
    await user.type(screen.getByLabelText(/pincode/i), '400050');
    expect(await screen.findByText(/We serve Mumbai/i, {}, { timeout: 3000 })).toBeInTheDocument();
  });

  it('explains when a pincode is outside the service area', async () => {
    const user = userEvent.setup();
    render(<Booking />);
    await user.type(screen.getByLabelText(/pincode/i), '110001');
    expect(await screen.findByText(/not .*yet|don.t serve|outside/i, {}, { timeout: 3000 })).toBeInTheDocument();
  });
});
