---
name: recorrido-teclado
description: Recorre una página solo con el teclado y registra tecla, foco, lo observado y lo esperado. Detecta trampas de foco, foco invisible y orden ilógico.
---

# Recorrido de teclado

Solo teclas: `press Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, flechas.
Prohibido `click` en esta prueba.

1. Abre la página desde cero.
2. Pulsa y mira dónde está el foco:
   ```
   npx agent-browser --session arnes-reforzado press Tab
   npx agent-browser --session arnes-reforzado eval --stdin < scripts/foco-actual.js
   ```
3. Apunta cada paso en `<ejecución>/teclado-<página>.md`:
   | N.º | Tecla | Foco | Observado | Esperado |
4. Sigue hasta volver al principio o hasta 60 pulsaciones.

## Qué vigilar

- **Trampa:** el foco no sale de una zona con Tab ni con Escape.
- **Foco invisible:** `contorno` «none» y sin sombra, o `enPantalla` falso. Haz captura para confirmarlo a la vista.
- **Orden:** el foco salta de forma distinta al orden visual.
- **No se llega:** algo se usa con ratón y nunca recibe el foco. Compáralo con el snapshot.
- **Cambios sin pedirlos:** algo se abre o cambia solo al recibir el foco.
- **Sin atajo:** no hay forma de saltar los bloques repetidos.

Cada sospecha es un hallazgo `candidato` con método `teclado` y las teclas exactas para reproducirlo.
