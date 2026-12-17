# vineethere.github.io

My portfolio, in a dark midnight theme. Instead of screenshots, it has three small React apps you can use, modelled on the kinds of flows I build at Jio Platforms. Turn on **X-ray** in the header to see the component boundaries and how many times each one has rendered.

**Live:** https://vineethere.github.io

All three demos are rebuilt from scratch with made-up products and data. None of it is Jio's code or design.

## The demos

| Demo | What you can do | What it shows |
| --- | --- | --- |
| Phone storefront | Filter by brand and price, sort, switch storage, apply exchange and bank offers, add to cart | Redux Toolkit slices, memoised selectors (`createSelector`), `React.memo` cards, View Transitions on filter changes, animated price and cart totals |
| Booking flow | Enter a pincode, pick a day and slot, review, confirm | `useReducer` wizard, a debounced custom hook, `AbortController` for stale requests, error and retry states, step transitions |
| Survey builder | Add, edit, reorder and remove questions; switch the preview to 40 sample answers | `useReducer` with typed actions, controlled inputs, derived state, an accessible radio group, animated result bars |

Try pincode `400050` (Mumbai), `411001` (Pune) or `560034` (Bengaluru). `999999` simulates a failed request.

## How it is built

- `src/demos/*`: each demo is a lazy-loaded chunk. `Demo.tsx` mounts it only when it scrolls near the viewport (`IntersectionObserver`), with a skeleton while it loads.
- `src/xray/Xray.tsx`: a context plus a wrapper that counts renders with a ref. With X-ray on, you can watch a memoised product card keep its count while the grid around it re-renders.
- `src/demos/store/pricing.ts`: the pricing rules (exchange first, then a 10% bank offer capped at ₹1,500, then a 12-month EMI) are pure functions with their own tests.
- The hero is a phone that plays miniature versions of the three demos on a loop (pauses on hover). Motion is CSS-first. Everything respects `prefers-reduced-motion`.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # Vitest + Testing Library (25 tests)
npm run build    # production build
```

## Stack

React 19, JavaScript (ES modules, JSX), Redux Toolkit, Vite, Vitest, Testing Library. No UI library. Fonts are self-hosted with Fontsource. GitHub Actions runs the tests and deploys to GitHub Pages on every push to `main`.

I'm open to frontend and full-stack roles in Mumbai, Bengaluru and Pune: [vineetarora2001@gmail.com](mailto:vineetarora2001@gmail.com).
