import { configureStore, createSelector, createSlice } from '@reduxjs/toolkit';
import { products } from './data';
import { priceFor } from './pricing';
export const PRICE_CEILING = 70000;
const filters = createSlice({
  name: 'filters',
  initialState: { brands: [], maxPrice: PRICE_CEILING, sort: 'popular', offers: { exchange: false, bank: false } },
  reducers: {
    toggleBrand(state, { payload }) {
      state.brands = state.brands.includes(payload) ? state.brands.filter((b) => b !== payload) : [...state.brands, payload];
    },
    setMaxPrice(state, { payload }) {
      state.maxPrice = payload;
    },
    setSort(state, { payload }) {
      state.sort = payload;
    },
    toggleOffer(state, { payload }) {
      state.offers[payload] = !state.offers[payload];
    },
    reset(state) {
      state.brands = [];
      state.maxPrice = PRICE_CEILING;
      state.sort = 'popular';
    },
  },
});
const cart = createSlice({
  name: 'cart',
  initialState: { lines: [], open: false },
  reducers: {
    add(state, { payload }) {
      const line = state.lines.find((l) => l.id === payload.id && l.storageIndex === payload.storageIndex);
      if (line) line.qty += 1;
      else state.lines.push({ ...payload, qty: 1 });
    },
    changeQty(state, { payload }) {
      const line = state.lines[payload.index];
      if (!line) return;
      line.qty += payload.delta;
      if (line.qty <= 0) state.lines.splice(payload.index, 1);
    },
    setOpen(state, { payload }) {
      state.open = payload;
    },
  },
});
export const filterActions = filters.actions;
export const cartActions = cart.actions;
export const makeStore = () => configureStore({ reducer: { filters: filters.reducer, cart: cart.reducer } });
const selectFilters = (s) => s.filters;
/** Memoised: recomputes only when filters change, not when the cart does. */
export const selectVisibleProducts = createSelector([selectFilters], (f) => {
  const list = products.filter((p) => (f.brands.length === 0 || f.brands.includes(p.brand)) && p.price <= f.maxPrice);
  const sorted = [...list];
  if (f.sort === 'low') sorted.sort((a, b) => a.price - b.price);
  else if (f.sort === 'high') sorted.sort((a, b) => b.price - a.price);
  else sorted.sort((a, b) => b.popularity - a.popularity);
  return sorted;
});
export const selectOffers = (s) => s.filters.offers;
export const selectCartCount = (s) => s.cart.lines.reduce((n, l) => n + l.qty, 0);
export const selectCartTotal = createSelector([(s) => s.cart.lines, selectOffers], (lines, offers) =>
  lines.reduce((sum, l) => {
    const p = products.find((x) => x.id === l.id);
    return sum + priceFor(p, l.storageIndex, offers).final * l.qty;
  }, 0),
);
