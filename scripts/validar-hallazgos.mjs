#!/usr/bin/env node
// Comprueba todos los auditorias/**/hallazgos.json contra el esquema.
// Sin dependencias. Sale con 1 si hay errores.
// Uso: npm run validar            (todos)
//      npm run validar -- <ruta>  (uno)
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const esquema = JSON.parse(readFileSync(join(raiz, 'auditorias/esquema-hallazgos.json'), 'utf8'));
const reglas = esquema.properties.hallazgos.items;

function buscar(carpeta) {
  if (!existsSync(carpeta)) return [];
  return readdirSync(carpeta).flatMap((nombre) => {
    const ruta = join(carpeta, nombre);
    if (statSync(ruta).isDirectory()) return buscar(ruta);
    return nombre === 'hallazgos.json' ? [ruta] : [];
  });
}

function validar(ruta) {
  const errores = [];
  let datos;
  try {
    datos = JSON.parse(readFileSync(ruta, 'utf8'));
  } catch (e) {
    return [`no es JSON válido: ${e.message}`];
  }
  for (const campo of esquema.required) {
    if (datos[campo] === undefined) errores.push(`falta el campo «${campo}»`);
  }
  if (!Array.isArray(datos.hallazgos)) return errores;

  const vistos = new Set();
  datos.hallazgos.forEach((h, i) => {
    const quien = h.id || `hallazgo n.º ${i + 1}`;
    for (const campo of reglas.required) {
      const valor = h[campo];
      if (valor === undefined || valor === null || valor === '') errores.push(`${quien}: falta «${campo}»`);
    }
    for (const [campo, regla] of Object.entries(reglas.properties)) {
      const valor = h[campo];
      if (valor === undefined) continue;
      if (regla.enum && !regla.enum.includes(valor)) errores.push(`${quien}: «${campo}» vale «${valor}» y debe ser uno de: ${regla.enum.join(', ')}`);
      if (regla.pattern && !(typeof valor === 'string' && new RegExp(regla.pattern).test(valor))) errores.push(`${quien}: «${campo}» no tiene el formato esperado («${valor}»)`);
      if (regla.type === 'string' && typeof valor !== 'string') errores.push(`${quien}: «${campo}» debe ser texto`);
      if (regla.type === 'array' && !Array.isArray(valor)) errores.push(`${quien}: «${campo}» debe ser una lista`);
    }
    if (vistos.has(h.id)) errores.push(`${quien}: id repetido`);
    vistos.add(h.id);
    const evidencia = Array.isArray(h.evidencia) ? h.evidencia : [];
    for (const archivo of evidencia) {
      if (!existsSync(join(dirname(ruta), archivo))) errores.push(`${quien}: la evidencia «${archivo}» no existe en disco`);
    }
    if (h.estado === 'confirmado' && evidencia.length === 0) errores.push(`${quien}: está «confirmado» y no tiene evidencia`);
  });
  return errores;
}

const archivos = process.argv[2] ? [process.argv[2]] : buscar(join(raiz, 'auditorias'));
if (archivos.length === 0) {
  console.log('No hay ningún hallazgos.json todavía.');
  process.exit(0);
}
let total = 0;
for (const ruta of archivos) {
  const errores = validar(ruta);
  total += errores.length;
  const nombre = relative(raiz, ruta);
  if (errores.length === 0) console.log(`✓ ${nombre}`);
  else console.log(`✗ ${nombre}\n${errores.map((e) => `  - ${e}`).join('\n')}`);
}
if (total > 0) {
  console.log(`\n${total} error(es). Corrígelos antes de terminar.`);
  process.exit(1);
}
