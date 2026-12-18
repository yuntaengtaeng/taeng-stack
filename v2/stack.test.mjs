import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, readdirSync, writeFileSync, rmSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const read = f => readFileSync(join(root, f), 'utf8');
const run = (script, ...args) => JSON.parse(execFileSync(process.execPath, [join(root, script), ...args], { encoding: 'utf8', cwd: tmpdir() }));

test('시작 시 공통 원칙과 절차 경로만 전달', () => {
  const out = run('hooks/start.mjs').hookSpecificOutput;
  assert.equal(out.hookEventName, 'SessionStart');
  assert.ok(out.additionalContext.startsWith(read('skills/taeng-mode/core.md')));
  assert.ok(out.additionalContext.length < 10000);
  for (const f of readdirSync(join(root,'skills/taeng-mode/playbooks'))) {
    assert.ok(out.additionalContext.includes(f));
    assert.ok(!out.additionalContext.includes(read('skills/taeng-mode/playbooks/' + f)));
  }
});

test('자동 선택 대상과 도움말 일치', () => {
  const auto = [];
  for (const n of readdirSync(join(root,'skills'))) {
    const body = read('skills/' + n + '/SKILL.md');
    assert.ok(body.includes('name: ' + n + '\n'));
    const manual = body.includes('disable-model-invocation: true');
    if (!manual) auto.push(n);
    assert.ok(read('README.md').includes('- ' + n + ' — ' + (manual ? '직접 호출' : '필요시 자동')));
  }
  assert.deepEqual(auto.sort(), ['architect','benchmark-checklist','blast-radius','knowledge','tdd','verify']);
});

test('프로젝트, 기간, 역할, 하위 기록 제외와 원문 비노출', t => {
  const dir = realpathSync(mkdtempSync(join(tmpdir(),'sample project ')));
  t.after(() => rmSync(dir, {recursive:true,force:true}));
  const m = {type:'user',cwd:dir,timestamp:new Date().toISOString(),message:{role:'user',content:'TDD SAMPLE_PRIVATE'}};
  const data = [m,m,{...m,cwd:dir+'other'},{...m,isSidechain:true},{...m,timestamp:'2000-01-01'},{...m,type:'assistant'}];
  data.forEach((e,i)=>writeFileSync(join(dir,i+'.jsonl'),[e,e].map(x=>JSON.stringify(x)).join('\n')));
  mkdirSync(join(dir,'subagents'));
  writeFileSync(join(dir,'subagents','test.jsonl'), JSON.stringify(m));
  const out = run('skills/automate-me/scripts/extract.mjs',dir,dir,'7');
  assert.equal(out.sessions,2);
  assert.equal(out.counts['테스트 우선'],2);
  assert.ok(!JSON.stringify(out).includes('SAMPLE_PRIVATE'));
});

test('v2 미리보기, 리뷰, 리팩터링, 기능 지도와 보고 양식은 필요할 때만 읽는다', () => {
  const context = run('hooks/start.mjs').hookSpecificOutput.additionalContext;
  for (const name of ['prototype', 'review', 'refactoring']) {
    assert.ok(context.includes(name + '.md'), name);
    assert.ok(!context.includes(read('skills/taeng-mode/playbooks/' + name + '.md')));
  }
  assert.ok(read('skills/verify/SKILL.md').includes('](report.md)'));
  for (const file of ['create-verification-skill/SKILL.md', 'verify/report.md']) {
    const body = read('skills/' + file);
    assert.ok(!context.includes(body));
  }
});
