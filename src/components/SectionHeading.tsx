import { m } from 'motion/react';

type Accent = 'purple' | 'blue' | 'white';

interface SectionHeadingProps {
  id?: string;
  start: string;
  accent: string;
  subtitle?: string;
  accentColor?: Accent;
}

const accentClass: Record<Accent, string> = {
  purple: 'text-jjk-purple glow-purple',
  blue: 'text-jjk-blue glow-blue',
  white: 'text-white glow-purple',
};

/**
 * Encabezado de sección reutilizable: mantiene el estilo original
 * (primera parte en blanco + palabra destacada con brillo) y unifica
 * tamaños, espaciado y animación en todas las secciones.
 */
export default function SectionHeading({ id, start, accent, subtitle, accentColor = 'purple' }: SectionHeadingProps) {
  return (
    <m.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className="text-center mb-14 md:mb-16"
    >
      <h2 id={id} className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight text-balance">
        {start} <span className={accentClass[accentColor]}>{accent}</span>
      </h2>
      {subtitle && (
        <p className="text-gray-300/80 text-base md:text-lg max-w-2xl mx-auto text-pretty">{subtitle}</p>
      )}
    </m.div>
  );
}
