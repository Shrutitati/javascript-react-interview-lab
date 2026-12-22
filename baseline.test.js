'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { debounce } = require('./baseline');

test('debounce runs only after the quiet period', async () => {
  let calls = 0;
  const debounced = debounce(() => calls += 1, 20);
  debounced();
  debounced();
  await new Promise((resolve) => setTimeout(resolve, 40));
  assert.equal(calls, 1);
});

test('debounce preserves latest arguments and this', async () => {
  let resolve;
  const completed = new Promise((resolvePromise) => {
    resolve = resolvePromise;
  });
  const object = {
    value: 10,
    fn: debounce(function (amount) {
      assert.equal(this.value, 10);
      assert.equal(amount, 2);
      resolve();
    }, 20),
  };
  object.fn(1);
  object.fn(2);
  await completed;
});

test('cancel prevents pending execution', async () => {
  let calls = 0;
  const debounced = debounce(() => calls += 1, 20);
  debounced();
  debounced.cancel();
  await new Promise((resolve) => setTimeout(resolve, 40));
  assert.equal(calls, 0);
});
