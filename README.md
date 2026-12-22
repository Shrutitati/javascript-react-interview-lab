# JavaScript + React Interview Lab

A hands-on study repository for developing and explaining JavaScript and React
at a senior interview level. We build small, tested features and use a
production-style GitHub workflow: focused branches, clear commits, pull
requests, and review.

## Learning approach

For each topic:

1. Learn the mental model and the important trade-offs.
2. Solve a small problem without copying a solution.
3. Add tests for expected behavior and edge cases.
4. Explain the design, complexity, and alternatives out loud.
5. Review the change as if it were a pull request.

## Roadmap

- **Day 1 — Setup and JavaScript fundamentals:** repository workflow, closures,
  `this`, timers, and debounce; React rendering and state fundamentals.
- **Next — JavaScript depth:** event loop, promises, async errors, prototypes,
  equality, memory, and common data structures.
- **React:** component design, state ownership, effects, forms, performance,
  testing, accessibility, and data fetching.
- **Real-world practice:** build a small application, review trade-offs, and
  prepare clear interview explanations.

## Local setup

Requires Node.js LTS and Git.

```powershell
npm test
```

## Debounce browser demo

Open `debounce-demo.html` in a browser to try the debounce exercise with a live
input, a quick-typing simulation, and a cancel button. The page loads the same
`baseline.js` implementation used by the Node tests.

## Branch workflow

Keep `main` releasable. Create a short-lived branch for each task, for example:

```powershell
git switch -c feat/day-01-study-guide
```

Make a focused change, run tests, commit with a clear message, push the branch,
and open a pull request into `main`. Merge only after reviewing the diff and
checks. Avoid committing directly to `main` for feature work.

## Day 1 baseline

See [baseline.md](./baseline.md) for the timed JavaScript and React exercises.
The baseline is intentionally not scored until the learner attempts it; we will
record strengths and gaps from their answers rather than guessing.
