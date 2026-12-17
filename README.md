# Arnés reforzado para auditar accesibilidad

Un ejemplo de cómo preparar Claude Code para que audite una web con método y
sin inventarse nada. La web de práctica es
[Alisio](https://retos.weaaare.com/alisio/), una aerolínea ficticia.

Un **arnés** es todo lo que rodea al modelo: instrucciones, herramientas y
comprobaciones. Aquí se divide en dos mitades:

- **Guías:** le dicen al agente qué hacer *antes* de actuar.
- **Sensores:** comprueban lo que ha hecho *después*.

## Cómo se usa, en tres pasos

1. **Prepara.** `npm install` (si falla por el registro: `npm install --registry https://registry.npmjs.org`).
2. **Audita.** Abre Claude Code en esta carpeta y pide:
   «Audita Alisio según `specs/auditoria.md`. Usa el subagente `auditor` para
   cada página y guarda todo en `auditorias/alisio/<fecha de hoy>/`».
3. **Revisa.** Pide: «Pasa el `revisor-hallazgos` por los hallazgos y después
   escribe el informe». Lee `informe.md` y la lista de «necesita una persona».

## Mapa de piezas

| Guías (antes) | Sensores (después) |
| --- | --- |
| `AGENTS.md`: mapa y reglas | `scripts/validar-hallazgos.mjs`: `npm run validar` |
| `specs/auditoria.md`: qué queremos y «hecho cuando» | `auditorias/esquema-hallazgos.json`: forma obligatoria de un hallazgo |
| `.claude/skills/`: seis procedimientos cortos | Hook `Stop` en `.claude/settings.json`: no deja terminar si el validador falla |
| `.claude/agents/auditor.md`: quién prueba | `.claude/agents/revisor-hallazgos.md`: quién intenta reproducir, con contexto limpio |
| `auditorias/alisio/alcance.md`: qué se audita | `auditorias/alisio/cobertura.md`: qué queda sin cubrir |
| Permisos `allow` | Permisos `deny` (`git push`, `rm -rf`) |

Las skills: `explorar-recorrido`, `escaner-axe`, `recorrido-teclado`,
`lector-virtual`, `evidencia`, `informe`.

Dos ideas sostienen el diseño:

- **Quien encuentra no confirma.** El auditor solo escribe candidatos. El revisor no ha visto la auditoría y solo puede leer y reproducir.
- **Lo que se puede comprobar con un script no se deja a la buena voluntad.** Un hallazgo sin evidencia en disco no pasa.

## Qué está probado

Probado el 17-dic-2026 contra la portada de Alisio (`auditorias/alisio/ejemplo/`):

| Pieza | Estado |
| --- | --- |
| Escáner axe (`agent-browser a11y --json`) | Probado |
| Recorrido de teclado (`press Tab` + `scripts/foco-actual.js`) | Probado, 14 pulsaciones |
| Lector virtual (`scripts/lector-virtual.mjs`) | Probado en el buscador de la portada |
| Evidencia (`highlight` + `screenshot`) | Probado |
| Validador y hook `Stop` (ejecutado a mano) | Probados, con casos buenos y malos |
| Servidor MCP `lector-virtual` (`.mcp.json`) | Arranca y lista herramientas. **No probado** recorriendo una página |
| Hook `Stop` dentro de una sesión real de Claude Code | **No probado** |
| Subagentes `auditor` y `revisor-hallazgos` | **No probados** de principio a fin |
| Resto del recorrido (resultados, asientos, pago, confirmación) | **No probado** |
| Tarea recurrente (`docs/auditoria-recurrente.md`) | **No probado**: escrito a partir de la documentación |

## Qué no hace

- **No certifica nada.** No dice que una web «cumple WCAG» ni que «es accesible». Dice qué se probó y qué se encontró.
- **No sustituye a un lector de pantalla real.** El lector virtual es una simulación en inglés. NVDA, JAWS, VoiceOver y TalkBack los prueba una persona.
- **No juzga el significado.** Si un texto alternativo existe, lo ve; si dice lo correcto, no. Tampoco el lenguaje claro ni si un error se entiende.
- **No prueba móvil, zoom al 400 %, control por voz ni otros navegadores.**
- **No sustituye a personas con discapacidad usando la web.**
- **No arregla la web.** Solo audita.
- **Puede equivocarse.** Por eso hay revisor, evidencia y el estado «necesita-persona». La tabla completa está en `auditorias/alisio/cobertura.md`.

## Repetirla cada semana

Ver `docs/auditoria-recurrente.md`.
