import { motion } from 'motion/react';
import { ExternalLink, Github, Database, Landmark, GraduationCap, Home } from 'lucide-react';
import Gojo3 from '../image/Gojo3.jpg';

const projects = [
  {
    title: "Sistema de Gestión de Cuentas Bancarias",
    description: "Gestor en consola para administrar cuentas, depósitos, retiros, créditos y CDT. Manejo de historial de movimientos y persistencia en memoria con diccionarios.",
    tech: ["Python", "Estructuras de Datos", "Consola"],
    icon: <Landmark className="w-6 h-6" />,
    link: "https://github.com/Sergio0973/SistemaBanco",
    github: "https://github.com/Sergio0973"
  },
  {
    title: "Making The Grade",
    description: "MVP para el Ministerio de Educación que estandariza pruebas escolares a nivel nacional, asegurando trazabilidad y facilidad de calificación bajo arquitectura sólida.",
    tech: ["Python", "Scrum", "Arquitectura de Software"],
    icon: <GraduationCap className="w-6 h-6" />,
    link: "https://github.com/Samuek2006/MakingTheGrade",
    github: "https://github.com/Sergio0973"
  },
  {
    title: "Proyecto LMS – Sistema de Gestión de Aprendizaje",
    description: "Plataforma web LMS para gestionar cursos, docentes, administrativos y lecciones en una institución educativa. Desarrollado en JavaScript Vanilla (ES Modules) con componentización, enrutamiento dinámico, LocalStorage e interfaz adaptable.",
    tech: ["JavaScript", "LMS", "LocalStorage"],
    icon: <Home className="w-6 h-6" />,
    link: "https://github.com/Sergio0973/Proyecto-LMS",
    github: "https://github.com/Sergio0973"
  }
];

export default function Projects() {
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
            Expansión de <span className="text-jjk-purple glow-purple">Dominio</span>
          </h2>
          <p className="text-gray-400">Proyectos destacados donde el flujo de datos es ley.</p>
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
                  <ExternalLink className="w-4 h-4" /> Demo
                </a>
                <a href={project.github} className="flex items-center gap-2 text-sm font-bold hover:text-jjk-blue transition-colors">
                  <Github className="w-4 h-4" /> GitHub
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
