// Describe el elemento que tiene el foco ahora mismo. Se usa con:
//   npx agent-browser --session arnes-reforzado eval --stdin < scripts/foco-actual.js
(() => {
  const el = document.activeElement;
  if (!el || el === document.body) return JSON.stringify({ foco: 'ninguno (body)' });
  const estilo = getComputedStyle(el);
  const caja = el.getBoundingClientRect();
  return JSON.stringify({
    etiqueta: el.tagName.toLowerCase(),
    rol: el.getAttribute('role'),
    nombre: (el.getAttribute('aria-label') || el.innerText || el.value || el.getAttribute('placeholder') || '').trim().slice(0, 60),
    id: el.id || null,
    clase: el.className || null,
    tabindex: el.getAttribute('tabindex'),
    contorno: `${estilo.outlineStyle} ${estilo.outlineWidth} ${estilo.outlineColor}`,
    sombra: estilo.boxShadow,
    posicion: { x: Math.round(caja.x), y: Math.round(caja.y), ancho: Math.round(caja.width), alto: Math.round(caja.height) },
    enPantalla: caja.width > 0 && caja.height > 0 && caja.bottom > 0 && caja.top < innerHeight,
  });
})()
