import type { PointerEvent } from 'react';

/**
 * Actualiza las variables CSS --mx y --my del elemento con clase `.spotlight-card`
 * para el resplandor interactivo sin disparar re-renders de React.
 */
export function handleSpotlightMove(event: PointerEvent<HTMLElement>) {
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  el.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

