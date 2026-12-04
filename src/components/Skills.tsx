import { m } from 'motion/react';
import {
  Code2, Layers, Database, Network, Webhook, BrainCircuit, Workflow,
  Lightbulb, Puzzle, MessageSquare, Users, ShieldCheck, RefreshCw, BookOpen,
} from 'lucide-react';
import Gojo1 from '../image/Gojo1.jpg';
import { useLanguage } from '../LanguageContext';
import SectionHeading from './SectionHeading';

const areaIcons = [Code2, Layers, Database, Network, Webhook, BrainCircuit, Workflow];
const softIcons = [Lightbulb, Puzzle, MessageSquare, Users, ShieldCheck, RefreshCw, BookOpen];

export default function Skills() {
  const { content } = useLanguage();
  const { skills } = content;

  return (
    <section id="habilidades" aria-labelledby="habilidades-title" className="section-lazy relative py-24 px-6 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <img
          src={Gojo1}
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover opacity-55 blur-[1px] scale-105"
        />
        <div className="absolute inset-0 bg-black/55" />
      </div>

      <div className="container mx-auto max-w-5xl relative z-10">
        <SectionHeading
          id="habilidades-title"
          start={skills.titleStart}
          accent={skills.titleAccent}
          subtitle={skills.subtitle}
          accentColor="blue"
        />

        <div className="space-y-14">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-jjk-blue mb-5 text-center md:text-left">
              {skills.areasHeading}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.areas.map((area, index) => {
                const Icon = areaIcons[index] ?? Code2;
                return (
                  <m.li
                    key={area}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-4 p-5 bg-black/60 border border-gray-800 hover:border-jjk-blue/60 rounded-xl backdrop-blur-md transition-colors duration-300 group"
                  >
                    <span className="p-2.5 rounded-lg bg-jjk-blue/15 text-jjk-blue group-hover:glow-blue transition-all">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-bold tracking-wide uppercase text-sm">{area}</span>
                  </m.li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-jjk-purple mb-5 text-center md:text-left">
              {skills.softHeading}
            </h3>
            <ul className="flex flex-wrap justify-center md:justify-start gap-3">
              {skills.soft.map((item, index) => {
                const Icon = softIcons[index] ?? Lightbulb;
                return (
                  <m.li
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.04 }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-black/60 border border-jjk-purple/40 rounded-full text-sm font-medium text-gray-100 backdrop-blur-md hover:bg-jjk-purple/20 transition-colors duration-300"
                  >
                    <Icon className="w-4 h-4 text-jjk-purple" aria-hidden="true" />
                    {item}
                  </m.li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
