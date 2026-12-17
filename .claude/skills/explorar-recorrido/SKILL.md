---
name: explorar-recorrido
description: Hace el mapa de páginas y estados de la web antes de auditar. Úsala al empezar una auditoría o cuando cambie el alcance.
---

# Explorar el recorrido

Sin mapa se audita solo la portada. Primero, saber qué hay.

1. Lee `auditorias/<web>/alcance.md`.
2. Abre la primera página: `npx agent-browser --session arnes-reforzado open <url>`.
3. Guarda el árbol de accesibilidad: `npx agent-browser --session arnes-reforzado snapshot > <ejecución>/snapshot-<página>.txt`.
4. Avanza por el recorrido como lo haría un cliente. En cada página apunta
   también sus **estados**: menús abiertos, diálogos, errores de formulario,
   avisos que aparecen solos.
5. Escribe `<ejecución>/mapa.md` con una tabla: página, URL, cómo se llega,
   estados, formularios.

No busques barreras todavía. No envíes datos reales: usa datos de prueba.
