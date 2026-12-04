import { useEffect, useState } from 'react';
import { m, useMotionValue, useSpring } from 'motion/react';

/**
 * Cursor de energía maldita.
 * Optimizado: usa motion values (sin re-render de React en cada mousemove)
 * y solo se activa en dispositivos con puntero fino y sin "reducir movimiento".
 */
export default function CursedCursor() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { damping: 20, stiffness: 150, mass: 0.5 });
  const ringY = useSpring(y, { damping: 20, stiffness: 150, mass: 0.5 });

  useEffect(() => {
    const query = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const handleMouseMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <m.div
        aria-hidden="true"
        className="fixed top-0 left-0 -ml-3 -mt-3 w-6 h-6 bg-jjk-purple rounded-full pointer-events-none z-[60] mix-blend-screen blur-sm will-change-transform"
        style={{ x, y }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 0.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <m.div
        aria-hidden="true"
        className="fixed top-0 left-0 -ml-6 -mt-6 w-12 h-12 border-2 border-jjk-blue rounded-full pointer-events-none z-[60] mix-blend-screen opacity-30 will-change-transform"
        style={{ x: ringX, y: ringY }}
      />
    </>
  );
}
