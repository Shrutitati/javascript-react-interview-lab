'use strict';

function debounce(fn, wait) {
  let timerId;

  function debounced(...args) {
    const context = this;
    clearTimeout(timerId);
    timerId = setTimeout(() => fn.apply(context, args), wait);
  }

  debounced.cancel = function cancel() {
    clearTimeout(timerId);
    timerId = undefined;
  };

  return debounced;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { debounce };
}

if (typeof window !== 'undefined') {
  window.debounce = debounce;
}
