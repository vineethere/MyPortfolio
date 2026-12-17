# vineethere.github.io

My portfolio, built as a working model of the JavaScript event loop.

**Live:** https://vineethere.github.io

The hero is a small runtime. It steps through a four-line script about me, showing the call stack, microtask queue, task queue and timers, and the console prints my introduction in the order the event loop produces. Two more tabs load quizzes from my [BFE.dev solutions repo](https://github.com/vineethere/JavaScript-Quizes-Solved-bigfrontendDev-): you predict the output, run it, and see where your guess went wrong.

## How it works

- `src/lib/runtime.ts`: each program is a list of full snapshots (stack, queues, console, current line, one-line explanation). They are built from small deltas, so stepping backwards is just a lower index.
- `src/data/programs.ts`: the three traces, written by hand.
- `src/components/Runtime.tsx`: tabs, code view with the current line, the four lanes, console, step controls and the prediction check.
- `src/lib/usePlayer.ts`: play/pause/step state. With `prefers-reduced-motion`, the intro shows its finished state instead of animating.

## Keeping the traces honest

The traces are hand-written, so a test runs every program for real in a Node `vm` context and checks that the trace ends with exactly the output JavaScript prints. Writing that test found a bug in the test itself: a stubbed `console.log` returned a value, which changed quiz 47's output. Real `console.log` returns `undefined`.

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # Vitest + Testing Library
npm run build    # typecheck + production build
```

## Stack

React 19, TypeScript (strict), Vite, Vitest, Testing Library. No UI library. Fonts are self-hosted with Fontsource. GitHub Actions runs the tests and deploys to GitHub Pages on every push to `main`.

## Content

Every number on the page can be checked: product figures link to their public source (Google Play, SKOCH), and repository counts match the linked repos.
