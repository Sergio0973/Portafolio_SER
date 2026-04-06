import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import DomainExpansion from './components/DomainExpansion';
import Skills from './components/Skills';
import TechGrid from './components/TechGrid';
import Contact from './components/Contact';
import CursedCursor from './components/CursedCursor';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from './LanguageContext';
import LanguageToggle from './components/LanguageToggle';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  const navLinks = [
    { name: t('nav.home'), href: '#' },
    { name: t('nav.about'), href: '#sobre-mi' },
    { name: t('nav.projects'), href: '#proyectos' },
    { name: t('nav.skills'), href: '#habilidades' },
    { name: t('nav.technologies'), href: '#tecnologias' },
    { name: t('nav.contact'), href: '#contacto' },
  ];

  return (
    <div className="min-h-screen bg-jjk-bg text-white selection:bg-jjk-purple selection:text-white overflow-x-hidden">
      <CursedCursor />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-jjk-bg/80 backdrop-blur-md border-b border-gray-800 px-6 py-4">
        <div className="container mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-black tracking-tighter"
          >
            SERGIO<span className="text-jjk-purple">.DEV</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex gap-8 text-sm font-bold uppercase tracking-widest">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="hover:text-jjk-blue transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            {/* Language Toggle Button */}
            <LanguageToggle />
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <LanguageToggle />
            <button 
              className="text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden absolute top-full left-0 w-full bg-jjk-bg border-b border-gray-800 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4 text-center">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-bold uppercase tracking-widest hover:text-jjk-purple transition-colors py-2"
                  >
                    {link.name}
                  </a>
                ))}
                
                {/* Mobile Language Toggle */}
                <LanguageToggle
                  className="w-full justify-center px-4 py-2 text-lg"
                  onToggle={() => setIsMenuOpen(false)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main>
        <Hero />
        
        <About />
        
        <div id="proyectos">
          <Projects />
        </div>

        <DomainExpansion />
        
        <div id="habilidades">
          <Skills />
        </div>
        
        <div id="tecnologias">
          <TechGrid />
        </div>

        <Contact />
      </main>

      <footer className="py-12 border-t border-gray-800 text-center text-gray-500 text-sm">
        <div className="container mx-auto px-6">
          <p className="mb-4">{t('footer.copyright')}</p>
          <p className="italic text-xs">"{t('footer.phrase')}"</p>
        </div>
      </footer>
    </div>
  );
}
