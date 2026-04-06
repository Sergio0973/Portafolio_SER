import { motion } from 'motion/react';
import { useLanguage } from '../LanguageContext';

export default function TechGrid() {
  const { t, language } = useLanguage();

  const techs = [
    { name: t('technologies.techs.0.name'), color: "text-blue-400" },
    { name: t('technologies.techs.1.name'), color: "text-yellow-400" },
    { name: t('technologies.techs.2.name'), color: "text-red-500" },
    { name: t('technologies.techs.3.name'), color: "text-green-500" },
    { name: t('technologies.techs.4.name'), color: "text-orange-500" },
    { name: t('technologies.techs.5.name'), color: "text-white" },
    { name: t('technologies.techs.6.name'), color: "text-green-600" },
    { name: t('technologies.techs.7.name'), color: "text-blue-300" },
  ];

  return (
    <section className="py-24 px-6 bg-jjk-bg">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {t('technologies.title').split(' ')[0]} <span className="text-white glow-purple">{t('technologies.title').split(' ')[1]}</span>
          </h2>
          <p className="text-gray-400">{t('technologies.subtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {techs.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgba(108, 99, 255, 0.1)",
                borderColor: "#6C63FF"
              }}
              className="p-6 bg-gray-900/30 border border-gray-800 rounded-xl text-center transition-all duration-300 cursor-default"
            >
              <div className={`text-xl font-bold ${tech.color} glow-sm`}>
                {tech.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}