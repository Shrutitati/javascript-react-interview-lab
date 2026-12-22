# Day 1 - Timed Baseline

## JavaScript problem (25 minutes)

Write a function `debounce(fn, wait)` that:

1. postpones `fn` until `wait` milliseconds of inactivity;
2. calls `fn` with the latest `this` and arguments;
3. returns a cancel method that prevents pending execution.

Example:

```js
const save = debounce((value) => console.log(value), 300);
save('first');
save('second'); // only this call should execute
```

Record:

- complexity and edge cases;
- no outside help;
- time used;
- a short explanation of your approach.

## React concept (10 minutes)

Explain React rendering and state updates. Cover:

- render, commit, and reconciliation;
- component state versus props;
- derived state and keys;
- state batching and stale closures;
- `useEffect` versus `useLayoutEffect`;
- when and why to use `useMemo` and `useCallback`.

Depth target: explain not only what each concept does, but why it is used and when it can hurt correctness or performance.

## Recording templaten

- JavaScript score:
- React concept score:
- Strengths:
- Gaps:
- Follow-up topics:
- Date/time:
- Baseline status: Setup complete; learner selected guided teaching before the timed answer attempt.
