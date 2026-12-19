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

test('작업 선택에 등록한 플레이북과 실제 파일이 일치하고 내부 링크가 유효하다', () => {
  const folder = join(root, 'skills/taeng-mode/playbooks');
  const core = read('skills/taeng-mode/core.md').split('## 작업 선택')[1].split('## ')[0];
  const routes = [...core.matchAll(/^- .+ — ([a-z-]+\.md)\s*$/gm)].map(m => m[1]);
  const files = readdirSync(folder).filter(f => f.endsWith('.md'));
  assert.deepEqual(routes.sort(), files.sort());
  for (const file of files) {
    const body = readFileSync(join(folder, file), 'utf8');
    assert.ok(body.trim(), file);
    for (const [, link] of body.matchAll(/\]\(([^)#]+\.md)(?:#[^)]+)?\)/g)) {
      if (!link.includes('://')) realpathSync(join(folder, link));
    }
  }
});

test('세션 시작 시 작업 목록 규칙은 경로만 전달한다', () => {
  const context = run('hooks/start.mjs').hookSpecificOutput.additionalContext;
  const folder = context.trimEnd().split('상세 절차 폴더 ').at(-1);
  const path = 'rules/task-list.md';
  assert.ok(context.includes(path));
  const rules = readFileSync(join(folder, '..', path), 'utf8').trim();
  assert.ok(rules && !context.includes(rules));
});

test('개발 절차가 세션에 주입된 공통 검토 기준을 가리키고 심층 리뷰는 별도로 읽는다', () => {
  const context = run('hooks/start.mjs').hookSpecificOutput.additionalContext;
  const folder = context.trimEnd().split('상세 절차 폴더 ').at(-1);
  for (const name of ['feature', 'bug-fix', 'refactoring', 'performance']) {
    const body = readFileSync(join(folder, name + '.md'), 'utf8');
    const link = body.match(/\]\(([^)]+core\.md)#([^)]+)\)/);
    assert.ok(link, name);
    assert.ok(!body.includes('review.md'), name);
    const section = readFileSync(join(folder, link[1]), 'utf8').split('\n## ')
      .find(s => s.split('\n')[0].trim().replaceAll(' ', '-') === link[2]);
    assert.ok(section && context.includes(section) && section.includes('review.md'), name);
  }
  assert.ok(!context.includes(readFileSync(join(folder, 'review.md'), 'utf8').trim()));
});

test('직접 호출하는 review는 기존 리뷰 플레이북을 참조한다', () => {
  const skill = read('skills/review/SKILL.md');
  assert.match(skill, /^disable-model-invocation: true$/m);
  const link = skill.match(/\]\(([^)]+\/review\.md)\)/);
  assert.ok(link);
  assert.equal(realpathSync(join(root, 'skills/review', link[1])),
    realpathSync(join(root, 'skills/taeng-mode/playbooks/review.md')));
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

test('미리보기, 리뷰, 리팩터링, 기능 지도와 보고 양식은 필요할 때만 읽는다', () => {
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

test('설계 원칙은 시작 경로와 architect에서 같은 파일을 가리키며 본문은 주입하지 않는다', () => {
  const context = run('hooks/start.mjs').hookSpecificOutput.additionalContext;
  const playbooks = context.trimEnd().split('상세 절차 폴더 ').at(-1);
  const folder = join(playbooks, '..', 'principles');
  const architect = read('skills/architect/SKILL.md');
  const links = [...architect.matchAll(/\]\(([^)]+\.md)\)/g)].map(m => join(root, 'skills/architect', m[1]));
  for (const name of ['model-the-domain', 'boundary-discipline', 'type-system-discipline', 'make-operations-idempotent']) {
    const path = join(folder, name + '.md');
    assert.ok(links.includes(path), name);
    assert.ok(context.includes(name + '.md'), name);
    const body = readFileSync(path, 'utf8').trim();
    assert.ok(body && !context.includes(body), name);
  }
});
