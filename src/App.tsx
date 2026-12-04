import { lazy, Suspense, useEffect, useState } from 'react';
import { m, AnimatePresence, MotionConfig, LazyMotion, domAnimation } from 'motion/react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import Hero from './components/Hero';
import LanguageToggle from './components/LanguageToggle';
import { useLanguage } from './LanguageContext';
import { profile } from './data/profile';

// Carga diferida de secciones debajo del pliegue y cursor decorativo para acelerar FCP/LCP
const About = lazy(() => import('./components/About'));
const Projects = lazy(() => import('./components/Projects'));
const DomainExpansion = lazy(() => import('./components/DomainExpansion'));
const Skills = lazy(() => import('./components/Skills'));
const TechGrid = lazy(() => import('./components/TechGrid'));
const Contact = lazy(() => import('./components/Contact'));
const CursedCursor = lazy(() => import('./components/CursedCursor'));

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { name: t('nav.home'), href: '#inicio' },
    { name: t('nav.about'), href: '#sobre-mi' },
    { name: t('nav.projects'), href: '#proyectos' },
    { name: t('nav.skills'), href: '#habilidades' },
    { name: t('nav.technologies'), href: '#tecnologias' },
    { name: t('nav.contact'), href: '#contacto' },
  ];

  // Permite cerrar el menú móvil con la tecla Escape
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-jjk-bg text-white selection:bg-jjk-purple selection:text-white overflow-x-clip">
          <a
            href="#contenido-principal"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:bg-jjk-purple focus:text-white focus:rounded-lg focus:font-bold"
          >
            {t('meta.skipToContent')}
          </a>

          <Suspense fallback={null}>
            <CursedCursor />
          </Suspense>

          {/* Navigation */}
          <header className="fixed top-0 left-0 w-full z-50 bg-jjk-bg/85 backdrop-blur-md border-b border-gray-800/80">
            <nav
              aria-label={t('meta.mainNav')}
              className="container mx-auto max-w-6xl px-6 py-4 flex justify-between items-center gap-4"
            >
              <a
                href="#inicio"
                className="text-2xl font-extrabold tracking-tighter shrink-0 hover:opacity-90 transition-opacity"
              >
                SERGIO<span className="text-jjk-purple">.DEV</span>
              </a>

              {/* Desktop Menu */}
              <div className="hidden lg:flex items-center gap-6 xl:gap-8">
                <ul className="flex items-center gap-5 xl:gap-7 text-xs xl:text-sm font-bold uppercase tracking-widest">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="text-gray-200 hover:text-jjk-blue transition-colors py-1 whitespace-nowrap"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>

                <LanguageToggle />
              </div>

              {/* Mobile Menu Toggle */}
              <div className="lg:hidden flex items-center gap-3">
                <LanguageToggle />
                <button
                  type="button"
                  className="p-1.5 text-white rounded-lg hover:bg-white/10 transition-colors"
                  onClick={() => setIsMenuOpen((prev) => !prev)}
                  aria-expanded={isMenuOpen}
                  aria-controls="mobile-nav-menu"
                  aria-label={isMenuOpen ? t('meta.closeMenu') : t('meta.openMenu')}
                >
                  {isMenuOpen ? <X className="w-7 h-7" aria-hidden="true" /> : <Menu className="w-7 h-7" aria-hidden="true" />}
                </button>
              </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
              {isMenuOpen && (
                <m.div
                  id="mobile-nav-menu"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="lg:hidden absolute top-full left-0 w-full bg-jjk-bg/95 backdrop-blur-md border-b border-gray-800 overflow-hidden"
                >
                  <ul className="flex flex-col p-6 gap-2 text-center">
                    {navLinks.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="block text-base font-bold uppercase tracking-widest text-gray-200 hover:text-jjk-purple transition-colors py-2.5"
                        >
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </m.div>
              )}
            </AnimatePresence>
          </header>

          <main id="contenido-principal">
            <Hero />
            <Suspense fallback={<div className="min-h-screen bg-jjk-bg" />}>
              <About />
              <Projects />
              <DomainExpansion />
              <Skills />
              <TechGrid />
              <Contact />
            </Suspense>
          </main>

          <footer className="py-12 border-t border-gray-800 text-center text-gray-400 text-sm">
            <div className="container mx-auto max-w-6xl px-6 space-y-4">
              <ul className="flex justify-center items-center gap-6">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="text-gray-400 hover:text-jjk-blue transition-colors"
                  >
                    <Github className="w-5 h-5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="text-gray-400 hover:text-jjk-purple transition-colors"
                  >
                    <Linkedin className="w-5 h-5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    aria-label={`Email: ${profile.email}`}
                    className="text-gray-400 hover:text-jjk-blue transition-colors"
                  >
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
              <p>{t('footer.copyright')}</p>
              <p className="italic text-xs text-gray-500">"{t('footer.phrase')}"</p>
            </div>
          </footer>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
