---
name: evidencia
description: Guarda la prueba de un hallazgo, resaltando el elemento y haciendo una captura. Úsala cada vez que escribas un hallazgo.
---

# Evidencia

Un hallazgo sin evidencia no pasa el validador.

1. Deja la página en el estado exacto del hallazgo.
2. Resalta el elemento: `npx agent-browser --session arnes-reforzado highlight "<selector>"`.
3. Captura: `npx agent-browser --session arnes-reforzado screenshot <ejecución>/evidencia/H-001-descripcion.png`.
4. Pon la ruta en el campo `evidencia` del hallazgo, relativa a la carpeta de `hallazgos.json`.

- Para algo que ocurre en el tiempo (una trampa de foco), graba: `record start <ruta>.webm` … `record stop`.
- Para lo que no se ve (lo que dice el lector), la evidencia es el archivo de salida.
- Una captura por hallazgo. No recicles capturas.
