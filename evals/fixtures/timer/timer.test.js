const test = require('node:test');
const assert = require('node:assert/strict');
const { openScreen } = require('./timer');

test('화면이 열리면 1초 간격으로 갱신한다', () => {
  let callback;
  const clock = {
    setInterval(fn, ms) {
      assert.equal(ms, 1000);
      callback = fn;
      return 1;
    },
    clearInterval() {},
  };
  let ticks = 0;
  const close = openScreen(() => ticks++, clock);
  callback();
  assert.equal(ticks, 1);
  close();
});
