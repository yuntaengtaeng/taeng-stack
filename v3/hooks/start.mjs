import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const mode = new URL('../skills/taeng-mode/', import.meta.url);
const core = readFileSync(new URL('core.md', mode), 'utf8');
const additionalContext = core + '\n상세 절차 폴더 ' + fileURLToPath(new URL('playbooks/', mode));
console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext } }));
