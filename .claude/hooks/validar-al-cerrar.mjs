#!/usr/bin/env node
// Hook «Stop»: si hay hallazgos y el validador falla, no deja terminar.
// Formato: https://code.claude.com/docs/en/hooks (decision «block» + reason, salida 0).
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

let entrada = {};
try { entrada = JSON.parse(readFileSync(0, 'utf8')); } catch {}
// Si ya hemos bloqueado una vez en este cierre, dejamos pasar para no hacer un bucle.
if (entrada.stop_hook_active) process.exit(0);

const raiz = fileURLToPath(new URL('../..', import.meta.url));
const r = spawnSync('node', ['scripts/validar-hallazgos.mjs'], { cwd: raiz, encoding: 'utf8' });
if (r.status === 0) process.exit(0); // sin hallazgos todavía, o todo correcto

console.log(JSON.stringify({
  decision: 'block',
  reason: `El validador de hallazgos falla. Corrige esto antes de terminar:\n${r.stdout}${r.stderr}`,
}));
process.exit(0);
