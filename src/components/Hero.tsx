import { useEffect, useState } from 'react';
import { m, AnimatePresence } from 'motion/react';
import { ArrowRight, Zap, Github, Linkedin, Mail, FileText } from 'lucide-react';
import Perfil from '../image/Perfil.jpg';
import { useLanguage } from '../LanguageContext';
import { profile, cv } from '../data/profile';

export default function Hero() {
  const { t, language, content } = useLanguage();
  const specialties = content.hero.specialties;
  const [specIndex, setSpecIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSpecIndex((prev) => (prev + 1) % specialties.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [specialties.length]);

  const socials = [
    { href: profile.github, label: 'GitHub', icon: Github, hover: '#6C63FF', external: true },
    { href: profile.linkedin, label: 'LinkedIn', icon: Linkedin, hover: '#8A2BE2', external: true },
    { href: `mailto:${profile.email}`, label: `Email: ${profile.email}`, icon: Mail, hover: '#6C63FF', external: false },
  ];

  return (
    <section
      id="inicio"
      aria-label={t('nav.home')}
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden px-6 pt-28 pb-12 md:pb-16"
    >
      {/* Background Energy Effect */}
      <div className="absolute inset-0 bg-cursed-gradient pointer-events-none" />

      <div className="container mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center z-10">
        {/* Animación rápida sin ocultar el texto (opacity inicial 0.95) para un LCP inmediato */}
        <m.div
          initial={{ opacity: 0.95, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="flex items-center gap-2 text-jjk-blue">
              <Zap className="w-5 h-5 glow-blue" aria-hidden="true" />
              <span className="uppercase tracking-widest text-sm font-bold glow-blue">{t('hero.tagline')}</span>
            </div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              {t('hero.availability')}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold mb-4 leading-[1.1] tracking-tight">
            <span className="block text-white">{t('hero.name')}</span>
            <span className="text-jjk-purple glow-purple">{t('hero.surname')}</span>
          </h1>

          <p className="text-xl md:text-2xl font-semibold text-white/90 mb-2">{t('hero.role')}</p>

          {/* Especialidades rotativas sutiles */}
          <div className="h-7 mb-5 overflow-hidden flex items-center" aria-live="off">
            <AnimatePresence mode="wait">
              <m.span
                key={`${language}-${specIndex}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="font-mono text-xs sm:text-sm text-jjk-blue/90 tracking-wide"
              >
                › {specialties[specIndex]}
              </m.span>
            </AnimatePresence>
          </div>

          <p className="text-base md:text-lg text-gray-300/80 mb-8 max-w-xl font-normal leading-relaxed text-pretty">
            {t('hero.description')}
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <m.a
              href="#proyectos"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 bg-jjk-purple text-white font-bold rounded-lg border-glow-purple inline-flex items-center gap-2 shadow-lg shadow-jjk-purple/20"
            >
              {t('hero.viewWork')} <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </m.a>
            <m.a
              href="#contacto"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-7 py-3.5 bg-transparent border-2 border-jjk-blue text-jjk-blue font-bold rounded-lg hover:bg-jjk-blue/10 transition-colors duration-300 inline-flex items-center"
            >
              {t('hero.contact')}
            </m.a>
            {cv.available && (
              <m.a
                href={language === 'es' ? cv.es : cv.en}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-7 py-3.5 border-2 border-gray-700 text-gray-200 font-bold rounded-lg hover:border-jjk-purple hover:text-white transition-colors duration-300 inline-flex items-center gap-2"
              >
                <FileText className="w-5 h-5" aria-hidden="true" /> {t('hero.downloadCv')}
              </m.a>
            )}
          </div>

          <ul className="flex gap-5 items-center">
            {socials.map(({ href, label, icon: Icon, hover, external }) => (
              <li key={label}>
                <m.a
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  whileHover={{ y: -4, color: hover }}
                  className="block p-1 text-gray-400 transition-colors"
                >
                  <Icon className="w-7 h-7" aria-hidden="true" />
                </m.a>
              </li>
            ))}
          </ul>
        </m.div>

        <m.div
          initial={{ opacity: 0.95, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="relative flex justify-center"
        >
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80">
            {/* Anillo orbital fino giratorio */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full border border-dashed border-jjk-blue/35 animate-orbital-spin pointer-events-none"
            />
            {/* Glow Rings */}
            <div className="absolute inset-0 rounded-full border-4 border-jjk-purple animate-pulse blur-md" aria-hidden="true" />
            <div className="absolute inset-0 rounded-full border-2 border-jjk-blue animate-ping opacity-20" aria-hidden="true" />

            <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-jjk-purple z-10 shadow-2xl shadow-jjk-purple/40 transition-transform duration-700 hover:scale-105">
              <img
                src={Perfil}
                alt={t('hero.photoAlt')}
                width={320}
                height={320}
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Floating Energy Particles */}
            <m.div
              aria-hidden="true"
              animate={{ y: [0, -20, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-10 left-1/2 w-4 h-4 bg-jjk-blue rounded-full blur-sm"
            />
            <m.div
              aria-hidden="true"
              animate={{ y: [0, -30, 0], opacity: [0, 0.8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
              className="absolute top-20 -right-10 w-3 h-3 bg-jjk-purple rounded-full blur-sm"
            />
          </div>
        </m.div>
      </div>

      {/* Quote: fluye con el contenido para no superponerse en pantallas pequeñas */}
      <p className="relative z-10 mt-14 md:mt-16 text-center text-sm md:text-base text-gray-400/70 italic px-4">
        "{t('hero.quote')}"
      </p>
    </section>
  );
}
