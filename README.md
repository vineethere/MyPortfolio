# vineethere.github.io

My portfolio, in a dark midnight theme. Instead of screenshots, it has two small React apps you can use, modelled on the kinds of flows I build at Jio Platforms. Both are rebuilt from scratch with made-up data; none of it is Jio's code or design.

**Live:** https://vineet-arora-tech.aipoweredqr.workers.dev

## The demos

| Demo | What you can do | What it shows |
| --- | --- | --- |
| Phone storefront | Filter by brand and price, sort, switch storage, apply exchange and bank offers, add to cart | Redux Toolkit slices, memoised selectors (`createSelector`), `React.memo` cards, View Transitions on filter changes, animated price and cart totals |
| Survey builder | Add, edit, reorder and remove questions; switch the preview to 40 sample answers | `useReducer` with action objects, controlled inputs, derived state, an accessible radio group, animated result bars |

## How it is built

- `src/demos/*`: each demo is a lazy-loaded chunk. `Demo.jsx` mounts it only when it scrolls near the viewport (`IntersectionObserver`), with a skeleton while it loads.
- `src/demos/store/pricing.js`: the pricing rules (exchange first, then a 10% bank offer capped at ₹1,500, then a 12-month EMI) are pure functions with their own tests.
- The hero is a phone that plays miniature versions of the demos on a loop (pauses on hover). Motion is CSS-first. Everything respects `prefers-reduced-motion`.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # Vitest + Testing Library 
npm run build    # production build
```

## Stack

React 19, JavaScript (ES modules, JSX), Redux Toolkit, Vite, Vitest, Testing Library. No UI library. Fonts are self-hosted with Fontsource. GitHub Actions runs the tests and deploys to GitHub Pages on every push to `main`.

I'm open to frontend and full-stack roles in Mumbai, Bengaluru, Pune and Hyderabad: [vineetarora2001@gmail.com](mailto:vineetarora2001@gmail.com).
