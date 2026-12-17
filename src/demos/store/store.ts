import { configureStore, createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { products, type Product } from './data';
import { priceFor, type Offers } from './pricing';

export type Sort = 'popular' | 'low' | 'high';

type FiltersState = { brands: Product['brand'][]; maxPrice: number; sort: Sort; offers: Offers };

export const PRICE_CEILING = 70000;

const filters = createSlice({
  name: 'filters',
  initialState: { brands: [], maxPrice: PRICE_CEILING, sort: 'popular', offers: { exchange: false, bank: false } } as FiltersState,
  reducers: {
    toggleBrand(state, { payload }: PayloadAction<Product['brand']>) {
      state.brands = state.brands.includes(payload) ? state.brands.filter((b) => b !== payload) : [...state.brands, payload];
    },
    setMaxPrice(state, { payload }: PayloadAction<number>) {
      state.maxPrice = payload;
    },
    setSort(state, { payload }: PayloadAction<Sort>) {
      state.sort = payload;
    },
    toggleOffer(state, { payload }: PayloadAction<keyof Offers>) {
      state.offers[payload] = !state.offers[payload];
    },
    reset(state) {
      state.brands = [];
      state.maxPrice = PRICE_CEILING;
      state.sort = 'popular';
    },
  },
});

export type CartLine = { id: string; storageIndex: number; qty: number };

const cart = createSlice({
  name: 'cart',
  initialState: { lines: [] as CartLine[], open: false },
  reducers: {
    add(state, { payload }: PayloadAction<{ id: string; storageIndex: number }>) {
      const line = state.lines.find((l) => l.id === payload.id && l.storageIndex === payload.storageIndex);
      if (line) line.qty += 1;
      else state.lines.push({ ...payload, qty: 1 });
    },
    changeQty(state, { payload }: PayloadAction<{ index: number; delta: number }>) {
      const line = state.lines[payload.index];
      if (!line) return;
      line.qty += payload.delta;
      if (line.qty <= 0) state.lines.splice(payload.index, 1);
    },
    setOpen(state, { payload }: PayloadAction<boolean>) {
      state.open = payload;
    },
  },
});

export const filterActions = filters.actions;
export const cartActions = cart.actions;

export const makeStore = () => configureStore({ reducer: { filters: filters.reducer, cart: cart.reducer } });
export type StoreState = ReturnType<ReturnType<typeof makeStore>['getState']>;

const selectFilters = (s: StoreState) => s.filters;

/** Memoised: recomputes only when filters change, not when the cart does. */
export const selectVisibleProducts = createSelector([selectFilters], (f) => {
  const list = products.filter((p) => (f.brands.length === 0 || f.brands.includes(p.brand)) && p.price <= f.maxPrice);
  const sorted = [...list];
  if (f.sort === 'low') sorted.sort((a, b) => a.price - b.price);
  else if (f.sort === 'high') sorted.sort((a, b) => b.price - a.price);
  else sorted.sort((a, b) => b.popularity - a.popularity);
  return sorted;
});

export const selectOffers = (s: StoreState) => s.filters.offers;
export const selectCartCount = (s: StoreState) => s.cart.lines.reduce((n, l) => n + l.qty, 0);

export const selectCartTotal = createSelector([(s: StoreState) => s.cart.lines, selectOffers], (lines, offers) =>
  lines.reduce((sum, l) => {
    const p = products.find((x) => x.id === l.id)!;
    return sum + priceFor(p, l.storageIndex, offers).final * l.qty;
  }, 0),
);
