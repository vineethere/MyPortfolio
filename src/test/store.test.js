import { products } from '../demos/store/data';
import { priceFor, rupees } from '../demos/store/pricing';
import {
  cartActions,
  filterActions,
  makeStore,
  selectCartCount,
  selectCartTotal,
  selectVisibleProducts,
} from '../demos/store/store';
const air = products.find((p) => p.id === 'n1');
describe('priceFor', () => {
  it('returns the list price with no offers', () => {
    expect(priceFor(air, 0, { exchange: false, bank: false }).final).toBe(18999);
  });
  it('adds the storage upgrade', () => {
    expect(priceFor(air, 1, { exchange: false, bank: false }).final).toBe(21999);
  });
  it('applies exchange first, then a 10% bank offer capped at 1,500', () => {
    const p = priceFor(air, 0, { exchange: true, bank: true });
    expect(p.exchange).toBe(3000);
    expect(p.bank).toBe(1500);
    expect(p.final).toBe(14499);
    expect(p.saved).toBe(22999 - 14499);
  });
  it('splits the final price into 12 monthly payments, rounded up', () => {
    expect(priceFor(air, 0, { exchange: false, bank: false }).emi).toBe(Math.ceil(18999 / 12));
  });
  it('formats rupees the Indian way', () => {
    expect(rupees(123456)).toBe('₹1,23,456');
  });
});
describe('store', () => {
  it('filters by brand and price, and sorts', () => {
    const store = makeStore();
    store.dispatch(filterActions.toggleBrand('Orbit'));
    expect(
      selectVisibleProducts(store.getState())
        .map((p) => p.id)
        .sort(),
    ).toEqual(['o1', 'o2']);
    store.dispatch(filterActions.setMaxPrice(20000));
    expect(selectVisibleProducts(store.getState()).map((p) => p.id)).toEqual(['o1']);
    store.dispatch(filterActions.reset());
    store.dispatch(filterActions.setSort('low'));
    const prices = selectVisibleProducts(store.getState()).map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
  it('memoises the visible list while filters are unchanged', () => {
    const store = makeStore();
    const first = selectVisibleProducts(store.getState());
    store.dispatch(cartActions.setOpen(true));
    expect(selectVisibleProducts(store.getState())).toBe(first);
  });
  it('merges cart lines and removes a line at zero', () => {
    const store = makeStore();
    store.dispatch(cartActions.add({ id: 'n1', storageIndex: 0 }));
    store.dispatch(cartActions.add({ id: 'n1', storageIndex: 0 }));
    store.dispatch(cartActions.add({ id: 'n1', storageIndex: 1 }));
    expect(store.getState().cart.lines).toHaveLength(2);
    expect(selectCartCount(store.getState())).toBe(3);
    expect(selectCartTotal(store.getState())).toBe(18999 * 2 + 21999);
    store.dispatch(cartActions.changeQty({ index: 1, delta: -1 }));
    expect(store.getState().cart.lines).toHaveLength(1);
  });
  it('recalculates the cart total when an offer is switched on', () => {
    const store = makeStore();
    store.dispatch(cartActions.add({ id: 'n1', storageIndex: 0 }));
    store.dispatch(filterActions.toggleOffer('exchange'));
    expect(selectCartTotal(store.getState())).toBe(15999);
  });
});
