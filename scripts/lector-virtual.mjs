#!/usr/bin/env node
// Lector de pantalla virtual sobre la página abierta con agent-browser.
// Inyecta @guidepup/virtual-screen-reader (copia local, porque la web puede
// bloquear scripts externos) y devuelve las frases que «diría» al recorrerla.
// Uso: node scripts/lector-virtual.mjs [selector] [maxPasos] > salida.json
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const selector = process.argv[2] || 'body';
const maxPasos = Number(process.argv[3] || 200);
const sesion = process.env.AB_SESSION || 'arnes-reforzado';
const raizRepo = fileURLToPath(new URL('..', import.meta.url));
const ruta = `${raizRepo}node_modules/@guidepup/virtual-screen-reader/lib/esm/index.browser.js`;

function evaluar(js) {
  return execFileSync('npx', ['agent-browser', '--session', sesion, 'eval', '--stdin'], {
    input: js,
    encoding: 'utf8',
    maxBuffer: 20 * 1024 * 1024,
  }).trim();
}

// 1. Cargar la librería: cambiamos su «export» final por una variable global.
let libreria;
try {
  libreria = readFileSync(ruta, 'utf8');
} catch {
  console.error('Falta la librería. Ejecuta antes: npm install');
  process.exit(1);
}
const exportacion = /export\s*\{[^}]*?([\w$]+)\s+as\s+virtual\b[^}]*\}/;
if (!exportacion.test(libreria)) {
  console.error('No reconozco el formato de la librería (¿ha cambiado de versión?).');
  process.exit(1);
}
libreria = libreria.replace(exportacion, (_, nombre) => `window.__lector = ${nombre};`);
evaluar(`(() => { ${libreria}\n return 'cargado'; })()`);

// 2. Recorrer con «siguiente» y recoger lo que se anuncia.
const recorrido = `(async () => {
  const lector = window.__lector;
  const raiz = document.querySelector(${JSON.stringify(selector)});
  if (!raiz) return JSON.stringify({ error: 'No existe el selector ${selector}' });
  await lector.start({ container: raiz });
  const primera = await lector.lastSpokenPhrase();
  let pasos = 0;
  while (pasos < ${maxPasos}) {
    await lector.next();
    pasos++;
    if (pasos > 1 && (await lector.lastSpokenPhrase()) === primera) break; // ha dado la vuelta
  }
  const frases = await lector.spokenPhraseLog();
  await lector.stop();
  return JSON.stringify({ url: location.href, selector: ${JSON.stringify(selector)}, pasos, frases });
})()`;

let salida = evaluar(recorrido);
try {
  salida = JSON.parse(salida);
  if (typeof salida === 'string') salida = JSON.parse(salida);
} catch {}
console.log(typeof salida === 'string' ? salida : JSON.stringify(salida, null, 2));
