import { motion } from 'motion/react';
import { useLanguage } from '../LanguageContext';

export default function DomainExpansion() {
  const { t } = useLanguage();
  const title = t('domain.title').split(' ');

  return (
    <section className="relative py-32 px-6 overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        <img
          src="/input_file_1.png"
          alt="Hollow Purple"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-jjk-bg via-transparent to-jjk-bg" />
        <div className="absolute inset-0 bg-gradient-to-b from-jjk-bg via-transparent to-jjk-bg" />
      </div>

      <div className="container mx-auto relative z-10 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-bold mb-6 tracking-tighter uppercase">
            {title[0]} <span className="text-jjk-purple glow-purple">{title.slice(1).join(' ')}</span>
          </h2>
          <p className="text-lg sm:text-2xl text-jjk-blue glow-blue font-bold italic mb-8">
            "{t('domain.mantra')}"
          </p>
          <div className="max-w-2xl mx-auto text-gray-300 text-lg leading-relaxed">
            {t('domain.description')}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
