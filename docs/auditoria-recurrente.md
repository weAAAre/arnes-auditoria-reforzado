# Repetir la auditoría cada semana

Objetivo: lanzar la auditoría sola, compararla con la anterior y avisar
**solo de lo nuevo**.

Fuente: documentación oficial de Claude Code, leída el 17-dic-2026.
No probado todavía en este repositorio.

- https://code.claude.com/docs/en/scheduled-tasks («Run prompts on a schedule»)
- https://code.claude.com/docs/en/desktop-scheduled-tasks
- https://code.claude.com/docs/en/routines («Automate work with scheduled tasks»)

## Tres opciones, según la documentación

| | En la nube (`/schedule`) | Escritorio | `/loop` |
| --- | --- | --- | --- |
| Dónde corre | Nube de Anthropic | Tu ordenador | Tu ordenador |
| Ordenador encendido | No | Sí | Sí |
| Sesión abierta | No | No | Sí |
| Archivos locales | No (clon nuevo del repositorio) | Sí | Sí |
| Intervalo mínimo | 1 hora | 1 hora en el formulario | 1 minuto |

`/loop` es para vigilar algo durante una sesión; sus tareas caducan a los 30
días. Para una auditoría semanal sirven las otras dos.

## Opción recomendada aquí: tarea programada de escritorio

Porque necesita `agent-browser` y las auditorías anteriores en disco.

1. En la app de escritorio, pestaña **Code**, pulsa **Scheduled** y **New task**.
2. Pon nombre e instrucciones (abajo), activa **Only on this computer** y elige esta carpeta.
3. Frecuencia: **Weekly**, con día y hora.
4. Pulsa **Run now** la primera vez y aprueba los permisos que pida.

También se puede pedir en una sesión local de escritorio: «programa cada lunes
a las 9:00 la auditoría de Alisio con estas instrucciones».

Ojo: solo corre con la app abierta y el ordenador despierto. Si se pierde una
ejecución, al despertar lanza una sola de recuperación.

## Opción en la nube

`/schedule` seguido de la descripción, por ejemplo
`/schedule auditoría semanal de Alisio los lunes a las 9`. Corre sobre un clon
nuevo: el repositorio tiene que estar en GitHub, con las auditorías anteriores
dentro, y el entorno debe poder instalar `agent-browser` y un navegador.
`/schedule list`, `/schedule update` y `/schedule run` sirven para gestionarla.

## Instrucciones para la tarea

```
Audita Alisio según specs/auditoria.md y guarda la ejecución en
auditorias/alisio/<fecha de hoy>/.

Después compara con la ejecución anterior (la carpeta con la fecha más
reciente, sin contar «ejemplo»):
- Compara hallazgos.json: mismo «pagina» + «elemento» + «criterio_wcag» es el
  mismo hallazgo.
- Compara los snapshot de cada página con el anterior para ver qué ha
  cambiado en la web.

Escribe auditorias/alisio/<fecha>/cambios.md con tres listas: nuevos,
resueltos y siguen igual. Avísame solo de los nuevos confirmados y de los
«necesita-persona». Si no hay nada nuevo, dilo en una línea.
No hagas git push.
```

`npx agent-browser diff snapshot --baseline <archivo>` compara la página abierta
con un snapshot guardado: úsalo con el `snapshot-<página>.txt` de la semana
anterior. Sin `--baseline` compara con el último snapshot de la misma sesión.
