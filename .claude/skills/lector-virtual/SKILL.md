---
name: lector-virtual
description: Simula un lector de pantalla en la página abierta y devuelve las frases que diría al recorrer la página o un formulario. Úsala en cada formulario y en zonas con componentes propios.
---

# Lector de pantalla virtual

Usa `@guidepup/virtual-screen-reader` inyectado en la página abierta. Hace falta `npm install` una vez.

```
node scripts/lector-virtual.mjs "form" 80 > <ejecución>/lector-<zona>.json
```

- Primer dato: selector CSS de la zona (por defecto `body`).
- Segundo dato: máximo de pasos (por defecto 200).

## Cómo leer la salida

Lee las frases en orden, sin mirar la pantalla, y pregúntate:

- ¿Cada campo dice su nombre y su tipo?
- ¿Los grupos (radios, casillas) dicen a qué pregunta responden?
- ¿Botones y enlaces se entienden fuera de contexto?
- ¿Hay cosas que se ven y no se anuncian, o al revés?
- ¿Los errores y los campos obligatorios se anuncian?

Cada sospecha es un hallazgo `candidato` con método `lector`.

## Límites

Es una simulación en inglés, no NVDA, JAWS ni VoiceOver. Sirve para detectar
nombres, roles y estados que faltan. No sustituye la prueba con un lector
real: apúntalo en `cobertura.md`.

Alternativa: el servidor MCP `lector-virtual` de `.mcp.json`
(herramientas `virtual_start`, `virtual_next`, `virtual_stop`…), que abre su propio navegador.
