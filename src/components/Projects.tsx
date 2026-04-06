import { motion } from 'motion/react';
import { ExternalLink, Github, Database, Landmark, GraduationCap, Home } from 'lucide-react';
import Gojo3 from '../image/Gojo3.jpg';
import { useLanguage } from '../LanguageContext';
export default function Projects() {
  const { t, language } = useLanguage();
  const projectTitleParts = t('projects.title').split(' ');
  const projectTitleFirst = projectTitleParts.shift() || '';
  const projectTitleRest = projectTitleParts.join(' ');

  const projects = [
    {
      title: t('projects.projects.0.title'),
      description: t('projects.projects.0.description'),
      tech: [t('projects.projects.0.tech.0'), t('projects.projects.0.tech.1'), t('projects.projects.0.tech.2')],
      icon: <Landmark className="w-6 h-6" />,
      link: "https://github.com/Sergio0973/SistemaBanco",
      github: "https://github.com/Sergio0973"
    },
    {
      title: t('projects.projects.1.title'),
      description: t('projects.projects.1.description'),
      tech: [t('projects.projects.1.tech.0'), t('projects.projects.1.tech.1'), t('projects.projects.1.tech.2')],
      icon: <GraduationCap className="w-6 h-6" />,
      link: "https://github.com/Samuek2006/MakingTheGrade",
      github: "https://github.com/Sergio0973"
    },
    {
      title: t('projects.projects.2.title'),
      description: t('projects.projects.2.description'),
      tech: [t('projects.projects.2.tech.0'), t('projects.projects.2.tech.1'), t('projects.projects.2.tech.2')],
      icon: <Home className="w-6 h-6" />,
      link: "https://github.com/Sergio0973/Proyecto-LMS",
      github: "https://github.com/Sergio0973"
    }
  ];

  return (
    <section
      className="relative py-24 px-6"
      style={{
        backgroundImage: `url(${Gojo3})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            {projectTitleFirst} <span className="text-jjk-purple glow-purple">{projectTitleRest}</span>
          </h2>
          <p className="text-gray-400">{t('projects.subtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-black/30 p-8 rounded-2xl border-glow-purple group relative overflow-hidden backdrop-blur-xl border border-jjk-purple/40 shadow-lg shadow-jjk-purple/30"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                {project.icon}
              </div>
              
              <div className="mb-6 p-3 bg-jjk-purple/20 rounded-lg w-fit text-jjk-purple">
                {project.icon}
              </div>
              
              <h3 className="text-2xl font-bold mb-3 group-hover:text-jjk-blue transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t, i) => (
                  <span key={i} className="px-3 py-1 bg-black/50 text-xs font-mono text-jjk-blue border border-jjk-blue/30 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
              
              <div className="flex gap-4">
                <a href={project.link} className="flex items-center gap-2 text-sm font-bold hover:text-jjk-purple transition-colors">
                  <ExternalLink className="w-4 h-4" /> {t('projects.viewDemo')}
                </a>
                <a href={project.github} className="flex items-center gap-2 text-sm font-bold hover:text-jjk-blue transition-colors">
                  <Github className="w-4 h-4" /> {t('projects.viewCode')}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
