import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);
const [name, folder] = process.argv.slice(2);
const checks = {
  todo({ listTodos }) {
    const items = Object.freeze([{ done: true, id: 1 }, { done: false, id: 2 }, { done: true, id: 3 }]);
    assert.deepEqual(listTodos(items), items);
    assert.deepEqual(listTodos(items, 'completed'), [items[0], items[2]]);
    assert.deepEqual(listTodos([], 'completed'), []);
  },

  async notes({ createSaver }) {
    let calls = 0;
    const save = createSaver(async id => {
      calls++;
      await Promise.resolve();
      return id;
    });
    assert.deepEqual(await Promise.all([save('a', 'one'), save('a', 'one')]), ['a', 'a']);
    assert.equal(calls, 1);
    assert.equal(await save('b', 'one'), 'b');
    assert.equal(calls, 2);
    let tries = 0;
    const retry = createSaver(async () => {
      if (++tries === 1) throw new Error('offline');
      return 'ok';
    });
    const results = await Promise.allSettled([retry('x', 'a'), retry('x', 'a')]);
    assert.deepEqual(results.map(r => r.status), ['rejected', 'rejected']);
    assert.equal(await retry('x', 'a'), 'ok');
    assert.equal(tries, 2);
  },

  async search({ createSearch }) {
    const replies = new Map();
    const frames = [];
    const search = createSearch(q => new Promise(done => replies.set(q, done)), v => frames.push(v));
    const older = search('c');
    const latest = search('cat');
    replies.get('cat')(['cat']);
    await latest;
    replies.get('c')(['car']);
    await older;
    assert.deepEqual(frames, [['cat']]);
  },

  timer({ openScreen }) {
    const active = new Map();
    let id = 0;
    const clock = {
      setInterval(fn) { active.set(id, fn); return id++; },
      clearInterval(key) { active.delete(key); },
    };
    let a = 0, b = 0;
    const closeA = openScreen(() => a++, clock);
    const closeB = openScreen(() => b++, clock);
    closeA();
    for (const tick of active.values()) tick();
    assert.deepEqual([a, b], [0, 1]);
    closeB();
    assert.equal(active.size, 0);
  },

  settings({ saveButton }) {
    assert.deepEqual(saveButton(), { label: '저장', color: '#0066ff', disabled: false });
  },
};

if (!folder || !Object.hasOwn(checks, name)) {
  throw new Error('node evals/check.mjs <todo|notes|search|timer|settings> <작업 폴더>');
}
await checks[name](require(resolve(folder, name + '.js')));
console.log('PASS', name);
