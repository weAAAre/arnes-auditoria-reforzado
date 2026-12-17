# Especificación: auditoría de accesibilidad con agente

## Qué queremos

Una lista de barreras de accesibilidad que una persona pueda comprobar por sí
misma en pocos minutos: dónde está, qué pasa, cómo se reproduce y una prueba.

- Recorrer todas las páginas y estados del alcance (`auditorias/<web>/alcance.md`).
- Usar cuatro métodos: escáner automático (axe), teclado, lector virtual y vista.
- Separar quien encuentra de quien confirma.
- Poder repetir la auditoría y comparar con la anterior.

## Qué no queremos

- Hallazgos sin evidencia o que nadie puede reproducir.
- Copiar la salida de axe como si fuera el informe.
- Frases como «la web es accesible» o «cumple WCAG 2.2».
- Arreglar la web: aquí solo se audita.
- Hallazgos inventados para rellenar. Mejor pocos y ciertos.

## Hecho cuando

- [ ] Cada página del alcance tiene salida de axe y snapshot guardados.
- [ ] Cada página tiene su recorrido de teclado registrado (tecla, foco, observado, esperado).
- [ ] Cada formulario tiene su salida del lector virtual.
- [ ] `hallazgos.json` cumple el esquema y `npm run validar` termina sin errores.
- [ ] Ningún hallazgo queda en `candidato`: todos son `confirmado`, `falso` o `necesita-persona`.
- [ ] `informe.md` dice qué se probó, qué no, y qué debe mirar una persona.
