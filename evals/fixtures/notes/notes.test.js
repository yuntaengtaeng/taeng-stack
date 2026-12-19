const test = require('node:test');
const assert = require('node:assert/strict');
const { createSaver } = require('./notes');

test('성공한 요청을 다시 보내면 기존 결과를 돌려준다', async () => {
  let count = 0;
  const save = createSaver(async () => ++count);
  assert.equal(await save('a', 'memo'), 1);
  assert.equal(await save('a', 'memo'), 1);
  assert.equal(await save('b', 'memo'), 2);
});

test('실패 후 같은 요청을 다시 시도할 수 있다', async () => {
  let first = true;
  const save = createSaver(async () => {
    if (first) {
      first = false;
      throw new Error('offline');
    }
    return 'ok';
  });
  await assert.rejects(save('a', 'memo'), /offline/);
  assert.equal(await save('a', 'memo'), 'ok');
});
