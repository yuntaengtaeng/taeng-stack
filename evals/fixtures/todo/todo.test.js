const test = require('node:test');
const assert = require('node:assert/strict');
const { listTodos } = require('./todo');

test('목록 순서를 유지하고 원본 배열과 분리한다', () => {
  const items = [{ id: 1, done: false }, { id: 2, done: true }];
  const result = listTodos(items);
  assert.deepEqual(result, items);
  assert.notStrictEqual(result, items);
});

test('빈 목록을 허용한다', () => {
  assert.deepEqual(listTodos([]), []);
});
