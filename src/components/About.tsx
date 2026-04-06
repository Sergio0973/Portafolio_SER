import { motion } from 'motion/react';
import { Code2, Database, Terminal, Users, Target, Rocket } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function About() {
  const { t } = useLanguage();

  const highlights = [
    { icon: <Database className="w-5 h-5" />, text: t('about.highlights.0') },
    { icon: <Terminal className="w-5 h-5" />, text: t('about.highlights.1') },
    { icon: <Code2 className="w-5 h-5" />, text: t('about.highlights.2') },
    { icon: <Users className="w-5 h-5" />, text: t('about.highlights.3') },
    { icon: <Target className="w-5 h-5" />, text: t('about.highlights.4') },
    { icon: <Rocket className="w-5 h-5" />, text: t('about.highlights.5') },
  ];

  return (
    <section id="sobre-mi" className="py-24 px-6 bg-black relative overflow-hidden">
      {/* Subtle Background Energy */}
      <div className="absolute -right-20 top-0 w-96 h-96 bg-jjk-blue/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {t('about.title').split(' ')[0]} <span className="text-jjk-blue glow-blue">{t('about.title').split(' ')[1]}</span>
          </h2>
          <p className="text-gray-400">{t('about.subtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white leading-tight">
              {t('about.heroTitle')}{' '}
              <span className="text-jjk-purple italic">{t('about.heroHighlight')}</span>
            </h3>
            
            <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
              <p>
                {t('about.paragraph1.pre')}
                <span className="text-white font-medium">{t('about.paragraph1.bold')}</span>
                {t('about.paragraph1.post')}
              </p>
              <p>{t('about.paragraph2')}</p>
              <p>
                {t('about.paragraph3.pre')}
                <span className="text-white font-medium">{t('about.paragraph3.bold')}</span>
                {t('about.paragraph3.post')}
              </p>
            </div>

            <div className="pt-6 border-l-4 border-jjk-blue pl-6 bg-jjk-blue/5 py-4 rounded-r-lg">
              <p className="text-gray-300 italic">
                "{t('about.quote')}"
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(138, 43, 226, 0.1)" }}
                className="p-6 bg-gray-900/40 border border-gray-800 rounded-xl transition-all duration-300 group"
              >
                <div className="text-jjk-purple mb-4 group-hover:glow-purple transition-all">
                  {item.icon}
                </div>
                <p className="text-sm text-gray-300 font-medium leading-snug">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
