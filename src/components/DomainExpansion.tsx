import { m } from 'motion/react';
import HollowPurple from '../image/Gojo5.jpg';
import { useLanguage } from '../LanguageContext';

export default function DomainExpansion() {
  const { t } = useLanguage();
  const title = t('domain.title').split(' ');

  return (
    <section aria-labelledby="domain-title" className="section-lazy relative py-28 md:py-32 px-6 overflow-hidden bg-black">
      <div className="absolute inset-0 z-0">
        {/* Antes apuntaba a /input_file_1.png (inexistente). Se usa la ilustración Hollow Purple del proyecto. */}
        <img
          src={HollowPurple}
          alt={t('domain.imageAlt')}
          loading="lazy"
          decoding="async"
          width={1920}
          height={1080}
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-jjk-bg via-transparent to-jjk-bg" />
        <div className="absolute inset-0 bg-gradient-to-b from-jjk-bg via-transparent to-jjk-bg" />
      </div>

      <div className="container mx-auto relative z-10 text-center">
        <m.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1 }}
        >
          <h2 id="domain-title" className="text-4xl sm:text-6xl md:text-8xl font-bold mb-6 tracking-tighter uppercase">
            {title[0]} <span className="text-jjk-purple glow-purple">{title.slice(1).join(' ')}</span>
          </h2>
          <p className="text-lg sm:text-2xl text-jjk-blue glow-blue font-bold italic mb-8 text-balance">
            "{t('domain.mantra')}"
          </p>
          <p className="max-w-2xl mx-auto text-gray-200 text-base md:text-lg leading-relaxed text-pretty">
            {t('domain.description')}
          </p>
        </m.div>
      </div>
    </section>
  );
}
