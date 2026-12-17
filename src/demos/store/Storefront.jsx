import { memo, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { Xray } from '../../xray/Xray';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';
import { brands, products } from './data';
import { priceFor, rupees, EMI_MONTHS } from './pricing';
import {
  cartActions,
  filterActions,
  makeStore,
  PRICE_CEILING,
  selectCartCount,
  selectCartTotal,
  selectOffers,
  selectVisibleProducts,
} from './store';
const useStoreSelector = (fn) => useSelector(fn);
/** Animates list changes with the View Transitions API where the browser supports it. */
function withTransition(update) {
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const doc = document;
  if (doc.startViewTransition && !reduced) doc.startViewTransition(() => flushSync(update));
  else update();
}
export default function Storefront() {
  const store = useMemo(makeStore, []);
  return (
    <Provider store={store}>
      <Xray name="Storefront">
        <div className="store">
          <Toolbar />
          <div className="store-body">
            <Filters />
            <ProductGrid />
          </div>
          <CartDrawer />
        </div>
      </Xray>
    </Provider>
  );
}
function Toolbar() {
  const dispatch = useDispatch();
  const count = useStoreSelector(selectCartCount);
  const sort = useStoreSelector((s) => s.filters.sort);
  return (
    <Xray name="Toolbar">
      <div className="store-toolbar">
        <label className="field-inline">
          Sort by
          <select value={sort} onChange={(e) => withTransition(() => dispatch(filterActions.setSort(e.target.value)))}>
            <option value="popular">Popularity</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
        <button type="button" className="cart-button" onClick={() => dispatch(cartActions.setOpen(true))}>
          Cart
          <span key={count} className="cart-count" aria-label={`${count} ${count === 1 ? 'item' : 'items'} in cart`}>
            {count}
          </span>
        </button>
      </div>
    </Xray>
  );
}
function Filters() {
  const dispatch = useDispatch();
  const f = useStoreSelector((s) => s.filters);
  return (
    <Xray name="Filters">
      <form className="filters" aria-label="Filters" onSubmit={(e) => e.preventDefault()}>
        <fieldset>
          <legend>Brand</legend>
          <div className="chips">
            {brands.map((b) => (
              <label key={b} className={`chip${f.brands.includes(b) ? ' is-on' : ''}`}>
                <input
                  type="checkbox"
                  checked={f.brands.includes(b)}
                  onChange={() => withTransition(() => dispatch(filterActions.toggleBrand(b)))}
                />
                {b}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="range">
          <span>
            Up to <strong>{rupees(f.maxPrice)}</strong>
          </span>
          <input
            type="range"
            min={8000}
            max={PRICE_CEILING}
            step={1000}
            value={f.maxPrice}
            onChange={(e) => dispatch(filterActions.setMaxPrice(Number(e.target.value)))}
          />
        </label>
        <fieldset>
          <legend>Offers</legend>
          <label className="switch">
            <input type="checkbox" checked={f.offers.exchange} onChange={() => dispatch(filterActions.toggleOffer('exchange'))} />
            Exchange my old phone (₹3,000 off)
          </label>
          <label className="switch">
            <input type="checkbox" checked={f.offers.bank} onChange={() => dispatch(filterActions.toggleOffer('bank'))} />
            Bank card: 10% off, up to ₹1,500
          </label>
        </fieldset>
      </form>
    </Xray>
  );
}
function ProductGrid() {
  const list = useStoreSelector(selectVisibleProducts);
  const dispatch = useDispatch();
  return (
    <Xray name="ProductGrid">
      <p className="store-count" aria-live="polite">
        {list.length} of {products.length} phones
      </p>
      {list.length === 0 ? (
        <div className="empty">
          <p>No phones match these filters.</p>
          <button type="button" className="button" onClick={() => withTransition(() => dispatch(filterActions.reset()))}>
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="grid">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </ul>
      )}
    </Xray>
  );
}
/** Memoised: adding to the cart doesn't re-render every card. Watch the counts in X-ray mode. */
const ProductCard = memo(function ProductCard({ product }) {
  const dispatch = useDispatch();
  const offers = useStoreSelector(selectOffers);
  const [storageIndex, setStorageIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const price = priceFor(product, storageIndex, offers);
  const shown = useAnimatedNumber(price.final);
  const add = () => {
    dispatch(cartActions.add({ id: product.id, storageIndex }));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };
  return (
    <li className="card" style={{ viewTransitionName: `card-${product.id}` }}>
      <Xray name="ProductCard">
        <div className="phone" style={{ '--phone': product.colour }} aria-hidden="true">
          <span className="phone-camera" />
        </div>
        <h4>{product.name}</h4>
        <p className="card-rating">
          {product.rating.toFixed(1)} ★ <span className="muted">{product.brand}</span>
        </p>
        {product.storage.length > 1 && (
          <div className="storage" role="radiogroup" aria-label={`${product.name} storage`}>
            {product.storage.map((s, i) => (
              <button
                key={s.label}
                type="button"
                role="radio"
                aria-checked={i === storageIndex}
                className={i === storageIndex ? 'is-on' : ''}
                onClick={() => setStorageIndex(i)}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}
        <Xray name="PriceBlock">
          <p className="price">
            <strong>{rupees(shown)}</strong> <s className="muted">{rupees(price.mrp)}</s>
          </p>
          <p className="price-note">
            You save {rupees(price.saved)}, or pay {rupees(price.emi)} a month for {EMI_MONTHS} months
          </p>
        </Xray>
        <button type="button" className={`button button-primary add${added ? ' is-added' : ''}`} onClick={add}>
          {added ? 'Added' : 'Add to cart'}
        </button>
      </Xray>
    </li>
  );
});
function CartDrawer() {
  const dispatch = useDispatch();
  const { lines, open } = useStoreSelector((s) => s.cart);
  const offers = useStoreSelector(selectOffers);
  const total = useStoreSelector(selectCartTotal);
  const shownTotal = useAnimatedNumber(total);
  return (
    <Xray name="CartDrawer">
      <div
        className={`drawer${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="false"
        aria-label="Cart"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="drawer-head">
          <h4>Your cart</h4>
          <button type="button" className="button" onClick={() => dispatch(cartActions.setOpen(false))}>
            Close
          </button>
        </div>
        {lines.length === 0 ? (
          <p className="muted">Your cart is empty. Add a phone to see the total update here.</p>
        ) : (
          <ul className="cart-lines">
            {lines.map((l, i) => {
              const p = products.find((x) => x.id === l.id);
              return (
                <li key={`${l.id}-${l.storageIndex}`}>
                  <span>
                    {p.name} <span className="muted">{p.storage[l.storageIndex].label}</span>
                  </span>
                  <span className="qty">
                    <button
                      type="button"
                      aria-label={`Remove one ${p.name}`}
                      onClick={() => dispatch(cartActions.changeQty({ index: i, delta: -1 }))}
                    >
                      −
                    </button>
                    {l.qty}
                    <button
                      type="button"
                      aria-label={`Add one ${p.name}`}
                      onClick={() => dispatch(cartActions.changeQty({ index: i, delta: 1 }))}
                    >
                      +
                    </button>
                  </span>
                  <span>{rupees(priceFor(p, l.storageIndex, offers).final * l.qty)}</span>
                </li>
              );
            })}
          </ul>
        )}
        <p className="cart-total">
          Total <strong>{rupees(shownTotal)}</strong>
        </p>
      </div>
    </Xray>
  );
}
