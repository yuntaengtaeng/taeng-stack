import { createReadStream, readdirSync, realpathSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { join } from 'node:path';

const [project, folder, duration = '30'] = process.argv.slice(2);
const days = Number(duration);
if (!project || !folder || !Number.isSafeInteger(days) || days < 1) {
  throw Error('프로젝트 경로, 기록 폴더, 양의 정수 일수를 지정하세요.');
}
const root = realpathSync(project);
const now = Date.now();
const topics = {
  '테스트 우선': /\bTDD\b|테스트.{0,6}먼저/i,
  '검증 근거': /실기기|검증 결과|측정 결과|실제 기기/,
  '설계 비교': /트레이드오프|대안.{0,6}비교/,
  '설명 방식': /쉽게 설명|간결하게|결론부터/,
  '조사 범위': /수정하지|고치지|읽기 전용/,
};
const counts = Object.fromEntries(Object.keys(topics).map(k => [k, 0]));
let sessions = 0;
for (const file of readdirSync(folder, { withFileTypes: true })) {
  if (!file.isFile() || !file.name.endsWith('.jsonl')) continue;
  const hits = new Set();
  let matched = false;
  const lines = createInterface({ input: createReadStream(join(folder, file.name)), crlfDelay: Infinity });
  for await (const line of lines) {
    let m;
    try { m = JSON.parse(line); } catch { continue; }
    if (m?.type !== 'user' || m.message?.role !== 'user' || m.isSidechain || m.isMeta || m.cwd !== root) continue;
    const t = Date.parse(m.timestamp);
    if (!(t <= now && t >= now - days * 86400000)) continue;
    const c = m.message.content;
    const raw = typeof c === 'string' ? c : Array.isArray(c) ? c.filter(x => x?.type === 'text').map(x => x.text).join('\n') : '';
    const msg = raw.replace(/```[\s\S]*?(?:```|$)/g, '').trim();
    if (!msg || msg.startsWith('<')) continue;
    matched = true;
    for (const [k, pattern] of Object.entries(topics)) if (pattern.test(msg)) hits.add(k);
  }
  if (matched) sessions++;
  for (const k of hits) counts[k]++;
}
console.log(JSON.stringify({ days, sessions, counts }, null, 2));
