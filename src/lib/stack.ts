// Secciones apiladas: cada panel queda "pegado" arriba y el siguiente lo cubre.
// Si un panel es más alto que la ventana, `top` negativo permite ver su parte inferior
// antes de que se quede fijo. Incluye el hero (antes quedaba cortado en laptops de ~768px).
export function initStack() {
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const panels = [...document.querySelectorAll<HTMLElement>('.hero, .section')];

  const update = () => {
    panels.forEach((panel) => {
      panel.style.position = media.matches ? 'relative' : 'sticky';
      panel.style.top = media.matches
        ? ''
        : `${Math.min(0, innerHeight - panel.offsetHeight)}px`;
    });
  };

  const observer = new ResizeObserver(update);
  panels.forEach((panel) => observer.observe(panel));
  window.addEventListener('resize', update);
  media.addEventListener('change', update);
  update();

  window.addEventListener(
    'pagehide',
    () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      media.removeEventListener('change', update);
    },
    { once: true },
  );
}
