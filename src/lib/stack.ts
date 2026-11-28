export function initStack() {
 const media = matchMedia('(prefers-reduced-motion: reduce)');
 const panels = [...document.querySelectorAll<HTMLElement>('.section')];
 const update = () => panels.forEach(panel => {
  panel.style.position = media.matches ? 'relative' : 'sticky';
  panel.style.top = media.matches ? '' : `${Math.min(0, innerHeight - panel.offsetHeight)}px`;
 });
 const observer = new ResizeObserver(update);
 panels.forEach(panel => observer.observe(panel));
 window.addEventListener('resize', update); media.addEventListener('change', update); update();
 window.addEventListener('pagehide', () => { observer.disconnect(); window.removeEventListener('resize', update); media.removeEventListener('change', update); }, {once:true});
}
