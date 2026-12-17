# Arnés de auditoría de accesibilidad

Este repositorio sirve para auditar una web con un agente y un navegador
(`agent-browser`). No contiene la web: solo las instrucciones, las pruebas y
los resultados. Empieza por `specs/auditoria.md`: dice qué se quiere y cuándo
está hecho.

## Dónde está cada cosa

| Ruta | Qué es |
| --- | --- |
| `specs/auditoria.md` | Qué queremos, qué no, y «hecho cuando» |
| `auditorias/<web>/alcance.md` | URL y recorrido que se audita |
| `auditorias/<web>/cobertura.md` | Qué método cubre qué, y qué queda para una persona |
| `auditorias/<web>/<fecha>/` | Una ejecución: salidas brutas, `evidencia/`, `hallazgos.json`, `informe.md` |
| `.claude/skills/` | Cómo se hace cada prueba, paso a paso |
| `.claude/agents/` | `auditor` (prueba) y `revisor-hallazgos` (intenta reproducir) |
| `auditorias/esquema-hallazgos.json`, `scripts/validar-hallazgos.mjs` | La comprobación automática |

## Reglas

- **Un hallazgo sin evidencia no existe.** Cada hallazgo lleva cómo se
  reproduce y un archivo en `evidencia/`. El validador lo comprueba.
- **Quien prueba no confirma.** El `auditor` escribe hallazgos `candidato`.
  El estado solo cambia con el veredicto del `revisor-hallazgos`, que parte de
  un contexto limpio; el agente principal lo anota.
- **Los subagentes no hablan entre sí.** Cada uno devuelve su plantilla al
  agente principal, que es quien decide el siguiente paso.
- **axe es un radar, no un auditor.** Su salida se guarda entera y se revisa;
  que no encuentre nada no significa que no haya barreras.
- **No certificamos.** Nunca escribas «cumple WCAG» ni «es accesible». Di qué
  se probó, qué se encontró y qué falta por probar.
- **Solo leer la web.** No envíes formularios con datos reales ni pagues.
- **Una sesión de navegador:** `--session arnes-reforzado`. Ciérrala al acabar.
- **Antes de terminar:** `npm run validar`. Un hook lo ejecuta al cerrar y no
  deja acabar si falla.

## Convenciones

- Español de España, frases cortas, sin jerga. Criterios como «1.3.1
  Información y relaciones» (WCAG 2.2).
- Identificadores `H-001`, `H-002`… Evidencia: `evidencia/H-001-descripcion.png`.
- Las salidas brutas (axe, snapshot, lector) no se editan a mano.
