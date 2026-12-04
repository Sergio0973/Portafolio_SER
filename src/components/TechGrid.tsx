import { m } from 'motion/react';
import { Braces, AppWindow, Database, BrainCircuit, Wrench, Boxes } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import SectionHeading from './SectionHeading';
import { handleSpotlightMove } from '../utils/spotlight';

const categoryIcons = [Braces, AppWindow, Database, BrainCircuit, Wrench, Boxes];

/** Colores originales por tecnología (se conservan del diseño inicial). */
const techColors: Record<string, string> = {
  JavaScript: 'text-yellow-400',
  TypeScript: 'text-blue-400',
  'C#': 'text-red-400',
  Python: 'text-green-400',
  MySQL: 'text-orange-400',
  MongoDB: 'text-white',
  React: 'text-green-500',
  'Node.js': 'text-blue-300',
};

export default function TechGrid() {
  const { content } = useLanguage();
  const { technologies } = content;

  return (
    <section id="tecnologias" aria-labelledby="tecnologias-title" className="section-lazy py-24 px-6 bg-jjk-bg">
      <div className="container mx-auto max-w-6xl">
        <SectionHeading
          id="tecnologias-title"
          start={technologies.titleStart}
          accent={technologies.titleAccent}
          subtitle={technologies.subtitle}
          accentColor="white"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.categories.map((category, index) => {
            const Icon = categoryIcons[index] ?? Boxes;
            return (
              <m.div
                key={category.name}
                onPointerMove={handleSpotlightMove}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="spotlight-card p-6 bg-gray-900/30 border border-gray-800 hover:border-jjk-blue hover:bg-jjk-blue/5 rounded-xl transition-colors duration-300 overflow-hidden"
              >
                <h3 className="flex items-center gap-3 mb-5 text-sm font-bold uppercase tracking-widest text-gray-200">
                  <Icon className="w-5 h-5 text-jjk-purple shrink-0" aria-hidden="true" />
                  {category.name}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className={`px-3 py-1.5 text-sm font-semibold bg-black/60 border border-gray-800 hover:border-jjk-purple/50 hover:-translate-y-0.5 transition-all duration-200 rounded-lg ${
                        techColors[item] ?? 'text-gray-100'
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </m.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
