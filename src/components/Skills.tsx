import { motion } from 'motion/react';
import { Database, Cpu, ShieldCheck } from 'lucide-react';
import Gojo1 from '../image/Gojo1.jpg';
import { useLanguage } from '../LanguageContext'; 

export default function Skills() {
  const { t, language } = useLanguage();

  const skills = [
    { name: t('skills.skills.0.name'), level: 90, icon: <Database className="w-5 h-5" /> },
    { name: t('skills.skills.1.name'), level: 85, icon: <Cpu className="w-5 h-5" /> },
    { name: t('skills.skills.2.name'), level: 80, icon: <ShieldCheck className="w-5 h-5" /> },
  ];

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={Gojo1} 
          alt="Domain Expansion" 
          className="w-full h-full object-cover opacity-55 blur-[1px] scale-105"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {t('skills.title').split(' ')[0]} <span className="text-jjk-blue glow-blue">{t('skills.title').split(' ')[1]}</span>
          </h2>
          <p className="text-gray-400">{t('skills.subtitle')}</p>
        </motion.div>

        <div className="space-y-10">
          {skills.map((skill, index) => (
            <div key={index} className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="text-jjk-blue">{skill.icon}</span>
                  <span className="font-bold tracking-wide uppercase text-sm">{skill.name}</span>
                </div>
                <span className="font-mono text-jjk-purple">{skill.level}%</span>
              </div>
              
              <div className="h-4 bg-gray-900 rounded-full overflow-hidden border border-gray-800">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-jjk-blue to-jjk-purple relative"
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
