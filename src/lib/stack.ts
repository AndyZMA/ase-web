// Secciones apiladas: cada panel queda "pegado" arriba y el siguiente lo cubre.
// Si un panel es más alto que la ventana, `top` negativo permite ver su parte inferior
// antes de que se quede fijo (incluye el hero).
//
// Móvil: en Chrome/Samsung Internet `innerHeight` cambia cuando la barra de URL se oculta
// o aparece al hacer scroll, y eso movía los paneles (parpadeo). Se mide `100svh` (viewport
// "pequeño"), que es estable, con un elemento sonda; si el navegador no soporta svh, cae a innerHeight.
export function initStack() {
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const panels = [...document.querySelectorAll<HTMLElement>('.hero, .section')];

  const probe = document.createElement('div');
  probe.setAttribute('aria-hidden', 'true');
  probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:100svh;visibility:hidden;pointer-events:none';
  document.body.append(probe);
  const viewportHeight = () => probe.offsetHeight || innerHeight;

  const set = (panel: HTMLElement, position: string, top: string) => {
    if (panel.style.position !== position) panel.style.position = position;
    if (panel.style.top !== top) panel.style.top = top;
  };

  const update = () => {
    const vh = viewportHeight();
    panels.forEach((panel) => {
      if (media.matches) set(panel, 'relative', '');
      else set(panel, 'sticky', `${Math.min(0, vh - panel.offsetHeight)}px`);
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
      probe.remove();
    },
    { once: true },
  );
}
