---
name: informe
description: Junta los hallazgos revisados en un informe corto para personas. Úsala al final, cuando el revisor ya ha pasado.
---

# Informe

1. Ejecuta `npm run validar`. Si falla, arregla antes de seguir.
2. Comprueba que no queda ningún hallazgo `candidato`.
3. Escribe `<ejecución>/informe.md`:
   - **Qué se probó:** páginas, estados y métodos.
   - **Confirmados:** ordenados por lo que más bloquea a una persona. Para cada uno: dónde, qué pasa, a quién afecta, cómo se reproduce, criterio, evidencia.
   - **Necesita una persona:** qué hay que mirar y por qué el agente no puede.
   - **Descartados:** los `falso`, en una línea cada uno.
   - **Qué no se probó.**
4. No escribas «cumple» ni «es accesible». No propongas código.
