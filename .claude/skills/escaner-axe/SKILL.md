---
name: escaner-axe
description: Pasa axe-core a una página con agent-browser y guarda la salida bruta. Úsala en cada página y estado del mapa.
---

# Escáner axe

**axe es un radar, no un auditor.** Avisa de lo que una máquina puede ver;
la mayoría de barreras no las ve. Cero avisos no significa cero barreras.

1. Deja la página en el estado que quieres medir (menú abierto, error visible…).
2. Ejecuta y guarda sin tocar:
   `npx agent-browser --session arnes-reforzado a11y --json > <ejecución>/axe-<página>.json`
3. Lee `data.violations` y también `data.incomplete` (lo que axe no pudo decidir).
4. Por cada aviso, mira el elemento en la página antes de creértelo.
5. Si es una barrera real, escribe un hallazgo `candidato` con método `axe`.
   Si es una buena práctica y no un criterio WCAG, dilo en «qué pasa».

Repite en cada estado: axe solo ve lo que hay en pantalla en ese momento.
