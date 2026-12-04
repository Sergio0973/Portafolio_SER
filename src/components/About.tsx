import { m } from 'motion/react';
import { Code2, Database, Network, Layers, Bot, Users, GraduationCap } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import SectionHeading from './SectionHeading';
import { handleSpotlightMove } from '../utils/spotlight';

const highlightIcons = [Database, Network, Layers, Bot, Code2, Users];

export default function About() {
  const { t, content } = useLanguage();
  const { about } = content;

  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-title" className="section-lazy py-24 px-6 bg-black relative overflow-hidden">
      {/* Subtle Background Energy */}
      <div className="absolute -right-20 top-0 w-96 h-96 bg-jjk-blue/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <SectionHeading
          id="sobre-mi-title"
          start={about.titleStart}
          accent={about.titleAccent}
          subtitle={about.subtitle}
          accentColor="blue"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <m.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight text-balance">
              {about.heroTitle}{' '}
              <span className="text-jjk-purple italic">{about.heroHighlight}</span>
            </h3>

            <div className="space-y-4 text-gray-300/80 text-base md:text-lg leading-relaxed">
              <p>
                {t('about.paragraph1.pre')}
                <span className="text-white font-medium">{t('about.paragraph1.bold')}</span>
                {t('about.paragraph1.post')}
              </p>
              <p>{about.paragraph2}</p>
              <p>
                {t('about.paragraph3.pre')}
                <span className="text-white font-medium">{t('about.paragraph3.bold')}</span>
                {t('about.paragraph3.post')}
              </p>
            </div>

            <blockquote className="border-l-4 border-jjk-blue pl-6 bg-jjk-blue/5 py-4 pr-4 rounded-r-lg">
              <p className="text-gray-300 italic">"{about.quote}"</p>
            </blockquote>
          </m.div>

          <m.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-sm font-bold uppercase tracking-widest text-jjk-blue mb-5">{about.valueHeading}</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {about.highlights.map((text, index) => {
                const Icon = highlightIcons[index] ?? Code2;
                return (
                  <m.li
                    key={index}
                    onPointerMove={handleSpotlightMove}
                    whileHover={{ y: -3, backgroundColor: 'rgba(138, 43, 226, 0.1)' }}
                    className="spotlight-card h-full p-6 bg-gray-900/40 border border-gray-800 hover:border-jjk-purple/40 rounded-xl transition-colors duration-300 group overflow-hidden"
                  >
                    <div className="text-jjk-purple mb-4 group-hover:glow-purple transition-all">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="text-sm text-gray-300 font-medium leading-snug">{text}</p>
                  </m.li>
                );
              })}
            </ul>
          </m.div>
        </div>

        {/* Formación académica */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <h3 className="flex items-center gap-3 text-2xl md:text-3xl font-bold mb-8">
            <GraduationCap className="w-7 h-7 text-jjk-blue glow-blue" aria-hidden="true" />
            {about.educationHeading}
          </h3>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {about.education.map((item) => (
              <li
                key={item.title}
                className="relative p-6 pl-7 bg-gray-900/40 border border-gray-800 rounded-xl overflow-hidden hover:border-jjk-blue/40 transition-colors duration-300"
              >
                <span className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-jjk-blue to-jjk-purple" aria-hidden="true" />
                <p className="font-mono text-xs text-jjk-blue mb-2">{item.date}</p>
                <p className="text-white font-semibold leading-snug mb-1">{item.title}</p>
                <p className="text-sm text-gray-400">{item.institution}</p>
              </li>
            ))}
          </ol>
        </m.div>
      </div>
    </section>
  );
}
