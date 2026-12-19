const test = require('node:test');
const assert = require('node:assert/strict');
const { saveButton } = require('./settings');

test('저장 버튼은 기본적으로 활성화된다', () => {
  const button = saveButton();
  assert.equal(button.label, '저장');
  assert.equal(button.disabled, false);
  assert.match(button.color, /^#[0-9a-f]{6}$/i);
});
