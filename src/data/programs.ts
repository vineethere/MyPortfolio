import { buildSteps, type Program } from '../lib/runtime';

const QUIZ_REPO = 'https://github.com/vineethere/JavaScript-Quizes-Solved-bigfrontendDev-';

export const intro: Program = {
  id: 'intro',
  label: 'About me',
  predict: false,
  code: `console.log('Vineet Arora');
setTimeout(() => console.log('Open to frontend and full-stack roles'), 0);
Promise.resolve().then(() => console.log('3 years shipping React at Jio'));
console.log('Frontend engineer, React + TypeScript');`,
  steps: buildSteps([
    { note: 'Four lines of JavaScript. Press play and watch the order they print in.' },
    { line: 1, stack: ['script', "console.log('Vineet Arora')"], print: 'Vineet Arora', note: 'Synchronous code runs first, top to bottom.' },
    { line: 2, stack: ['script', 'setTimeout(cb, 0)'], webApis: ['timer 0 ms → print roles'], note: 'setTimeout hands its callback to the browser’s timer and moves on.' },
    { line: 2, stack: ['script'], webApis: [], tasks: ['print roles'], note: 'The 0 ms timer is done, but its callback can only join the task queue.' },
    { line: 3, stack: ['script', 'Promise.then(cb)'], microtasks: ['print experience'], note: 'The promise is already resolved, so its callback goes into the microtask queue.' },
    { line: 4, stack: ['script', 'console.log(…)'], print: 'Frontend engineer, React + TypeScript', note: 'Still synchronous: this line prints before either callback.' },
    { stack: [], note: 'The script is finished and the call stack is empty. Now the event loop checks its queues.' },
    { line: 3, stack: ['print experience'], microtasks: [], print: '3 years shipping React at Jio', note: 'Microtasks always run first, all of them, before the next task.' },
    { line: 2, stack: ['print roles'], tasks: [], print: 'Open to frontend and full-stack roles', note: 'Only then does the loop take a task: the timer callback.' },
    { stack: [], note: 'Done. That ordering is the event loop, and it is most of what this page is about.' },
  ]),
};

export const promiseOrder: Program = {
  id: 'quiz-1',
  label: 'Quiz 1: Promise order',
  predict: true,
  source: { label: 'Quiz 1 in my BFE.dev solutions', href: `${QUIZ_REPO}/blob/main/001-promise-order.js` },
  code: `console.log(1)
const promise = new Promise((resolve) => {
  console.log(2)
  resolve()
  console.log(3)
})
console.log(4)
promise.then(() => {
  console.log(5)
}).then(() => {
  console.log(6)
})
console.log(7)
setTimeout(() => {
  console.log(8)
}, 10)
setTimeout(() => {
  console.log(9)
}, 0)`,
  steps: buildSteps([
    { note: 'Predict the output, then run it.' },
    { line: 1, stack: ['script', 'console.log(1)'], print: '1', note: 'Synchronous: prints 1.' },
    { line: 3, stack: ['script', 'Promise executor', 'console.log(2)'], print: '2', note: 'A promise executor runs immediately and synchronously.' },
    { line: 4, stack: ['script', 'Promise executor', 'resolve()'], note: 'resolve() settles the promise. Nothing is queued yet: no .then is attached.' },
    { line: 5, stack: ['script', 'Promise executor', 'console.log(3)'], print: '3', note: 'The executor keeps going after resolve(), so 3 prints too.' },
    { line: 7, stack: ['script', 'console.log(4)'], print: '4', note: 'Back in the script: prints 4.' },
    { line: 8, stack: ['script', 'promise.then(cb)'], microtasks: ['then → log 5'], note: 'The promise is already resolved, so the first .then callback is queued. The second .then has to wait for it.' },
    { line: 13, stack: ['script', 'console.log(7)'], print: '7', note: 'Prints 7. Both callbacks are still waiting.' },
    { line: 14, stack: ['script', 'setTimeout(cb, 10)'], webApis: ['timer 10 ms → log 8'], note: 'A 10 ms timer starts.' },
    { line: 17, stack: ['script', 'setTimeout(cb, 0)'], webApis: ['timer 10 ms → log 8', 'timer 0 ms → log 9'], note: 'A 0 ms timer starts.' },
    { stack: [], note: 'The script is done. Microtasks go next.' },
    { line: 9, stack: ['then → log 5'], microtasks: [], print: '5', note: 'Prints 5. Finishing this callback resolves the next promise in the chain…' },
    { line: 10, stack: [], microtasks: ['then → log 6'], note: '…so the second .then joins the microtask queue right away.' },
    { line: 11, stack: ['then → log 6'], microtasks: [], print: '6', note: 'Prints 6. The microtask queue is now empty.' },
    { stack: [], webApis: ['timer 10 ms → log 8'], tasks: ['log 9'], note: 'The 0 ms timer expires first, so its callback is the first task.' },
    { line: 18, stack: ['log 9'], tasks: [], print: '9', note: 'Prints 9.' },
    { stack: [], webApis: [], tasks: ['log 8'], note: 'After 10 ms the other timer expires.' },
    { line: 15, stack: ['log 8'], tasks: [], print: '8', note: 'Prints 8, last. A shorter delay wins, even if it was scheduled later.' },
    { stack: [], note: 'Sync first, then microtasks, then tasks in timer order.' },
  ]),
};

export const promiseOrderII: Program = {
  id: 'quiz-47',
  label: 'Quiz 47: Promise order II',
  predict: true,
  source: { label: 'Quiz 47 in my BFE.dev solutions', href: `${QUIZ_REPO}/blob/main/047-promise-order-ii.js` },
  code: `console.log(1)
setTimeout(() => {
  console.log(2)
}, 10)
setTimeout(() => {
  console.log(3)
}, 0)
new Promise((_, reject) => {
  console.log(4)
  reject(5)
  console.log(6)
}).then(() => console.log(7))
  .catch(() => console.log(8))
  .then(() => console.log(9))
  .catch(() => console.log(10))
  .then(() => console.log(11))
  .then(console.log)
  .finally(() => console.log(12))
console.log(13)`,
  steps: buildSteps([
    { note: 'A longer chain. Predict the output, then run it.' },
    { line: 1, stack: ['script', 'console.log(1)'], print: '1', note: 'Prints 1.' },
    { line: 2, stack: ['script', 'setTimeout(cb, 10)'], webApis: ['timer 10 ms → log 2'], note: 'A 10 ms timer starts.' },
    { line: 5, stack: ['script', 'setTimeout(cb, 0)'], webApis: ['timer 10 ms → log 2', 'timer 0 ms → log 3'], note: 'A 0 ms timer starts.' },
    { line: 9, stack: ['script', 'Promise executor', 'console.log(4)'], print: '4', note: 'The executor runs synchronously: prints 4.' },
    { line: 10, stack: ['script', 'Promise executor', 'reject(5)'], note: 'The promise is rejected with 5.' },
    { line: 11, stack: ['script', 'Promise executor', 'console.log(6)'], print: '6', note: 'reject() does not stop the executor, so 6 prints too.' },
    { line: 12, stack: ['script', '.then(…).catch(…)…'], microtasks: ['then(7), will be skipped'], note: 'The chain is attached. Only its first link is queued, because each link waits for the one before.' },
    { line: 19, stack: ['script', 'console.log(13)'], print: '13', note: 'Prints 13. The script ends.' },
    { line: 12, stack: ['then(7)'], microtasks: [], webApis: ['timer 10 ms → log 2'], tasks: ['log 3'], note: 'The promise is rejected, so .then(7) has no handler to run. It passes the rejection on. Meanwhile the 0 ms timer has expired.' },
    { line: 13, stack: [], microtasks: ['catch(8)'], note: 'Skipping still costs one microtask turn. Next in line: .catch(8).' },
    { line: 13, stack: ['catch(8)'], microtasks: [], print: '8', note: '.catch handles the rejection and prints 8. It returns undefined, so the chain is fulfilled again.' },
    { line: 14, stack: ['then(9)'], print: '9', note: 'Prints 9.' },
    { line: 15, stack: ['catch(10)'], note: 'Nothing is rejected now, so .catch(10) is skipped.' },
    { line: 16, stack: ['then(11)'], print: '11', note: 'Prints 11. This callback returns undefined.' },
    { line: 17, stack: ['then(console.log)'], print: 'undefined', note: 'console.log is the handler itself, so it logs the value it receives: undefined.' },
    { line: 18, stack: ['finally(12)'], print: '12', note: 'finally runs either way: prints 12. All microtasks are done.' },
    { line: 6, stack: ['log 3'], tasks: [], print: '3', note: 'Now the first task: the 0 ms timer prints 3.' },
    { line: 3, stack: ['log 2'], webApis: [], print: '2', note: 'After 10 ms the last timer prints 2.' },
    { stack: [], note: 'A skipped .then or .catch still takes a microtask turn, but it never changes the order of what prints.' },
  ]),
};

export const programs: Program[] = [intro, promiseOrder, promiseOrderII];
