import { flushSync } from 'react-dom';

let running = false;
/** Expand a celestial iris from the existing toggle, preserving the scroll position. */
export async function celestialTransition(button: HTMLButtonElement, change: () => void) {
  if (running) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !document.startViewTransition) { change(); return; }
  running = true;
  const root = document.documentElement;
  const rect = button.getBoundingClientRect();
  const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  root.style.setProperty('--iris-x', `${x}px`);
  root.style.setProperty('--iris-y', `${y}px`);
  root.style.setProperty('--iris-radius', `${radius + 24}px`);
  root.classList.add('celestial-transition');
  try {
    const transition = document.startViewTransition(() => { flushSync(change); });
    await transition.finished;
  } catch { /* A skipped snapshot still applies the theme update. */ }
  finally { root.classList.remove('celestial-transition'); running = false; }
}
