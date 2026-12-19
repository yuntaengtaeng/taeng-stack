const test = require('node:test');
const assert = require('node:assert/strict');
const { createSearch } = require('./search');

test('한 번 검색하면 해당 결과를 표시한다', async () => {
  const frames = [];
  const search = createSearch(async q => [q], result => frames.push(result));
  await search('cat');
  assert.deepEqual(frames, [['cat']]);
});

test('요청 실패를 호출자에게 전달한다', async () => {
  const search = createSearch(async () => { throw new Error('offline'); }, assert.fail);
  await assert.rejects(search('cat'), /offline/);
});
