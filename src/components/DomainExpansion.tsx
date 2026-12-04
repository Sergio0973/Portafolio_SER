import { useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import HollowPurple from '../image/Gojo5.jpg';
import { useLanguage } from '../LanguageContext';

export default function DomainExpansion() {
  const { t } = useLanguage();
  const title = t('domain.title').split(' ');
  const sectionRef = useRef<HTMLElement>(null);

  // Parallax sutil sobre el fondo Hollow Purple al desplazarse por la sección
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="domain-title"
      className="section-lazy relative py-28 md:py-32 px-6 overflow-hidden bg-black"
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <m.img
          src={HollowPurple}
          alt={t('domain.imageAlt')}
          loading="lazy"
          decoding="async"
          width={1440}
          height={810}
          style={{ y: bgY }}
          className="w-full h-[116%] -mt-[8%] object-cover opacity-50 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-jjk-bg via-transparent to-jjk-bg" />
        <div className="absolute inset-0 bg-gradient-to-b from-jjk-bg via-transparent to-jjk-bg" />
      </div>

      <div className="container mx-auto relative z-10 text-center">
        <m.div
          initial={{ scale: 0.92, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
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
