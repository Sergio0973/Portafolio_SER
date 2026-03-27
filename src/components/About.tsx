import { motion } from 'motion/react';
import { Code2, Database, Terminal, Users, Target, Rocket } from 'lucide-react';

export default function About() {
  const highlights = [
    { icon: <Database className="w-5 h-5" />, text: "Diseño de bases de datos normalizadas y optimización de consultas." },
    { icon: <Terminal className="w-5 h-5" />, text: "Automatización de procesos con enfoque en valor real." },
    { icon: <Code2 className="w-5 h-5" />, text: "Dominio de JavaScript, C#, Spring Boot, MySQL y Python." },
    { icon: <Users className="w-5 h-5" />, text: "Trabajo colaborativo y liderazgo de equipos técnicos." },
    { icon: <Target className="w-5 h-5" />, text: "Orientado a resultados y calidad de código excepcional." },
    { icon: <Rocket className="w-5 h-5" />, text: "En constante evolución hacia la Ingeniería de Sistemas." },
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
            Perfil del <span className="text-jjk-blue glow-blue">Hechicero</span>
          </h2>
          <p className="text-gray-400">Conoce la trayectoria y el código de Sergio Serrano.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white leading-tight">
              Tecnólogo en Sistemas con <span className="text-jjk-purple italic">+3 años de experiencia</span>
            </h3>
            
            <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
              <p>
                Soy Sergio Andrés Serrano Rivero, enfocado principalmente en el desarrollo <span className="text-white font-medium">backend</span>, 
                diseño de bases de datos y la automatización de procesos complejos.
              </p>
              <p>
                Me especializo en crear soluciones eficientes y escalables, dominando el arte del debugging 
                y la normalización de datos para generar un impacto real en cada sistema que toco.
              </p>
              <p>
                Mi enfoque es la <span className="text-white font-medium">calidad del código</span> y las buenas prácticas, 
                siempre listo para asumir retos tecnológicos innovadores y liderar equipos hacia el éxito.
              </p>
            </div>

            <div className="pt-6 border-l-4 border-jjk-blue pl-6 bg-jjk-blue/5 py-4 rounded-r-lg">
              <p className="text-gray-300 italic">
                "Mi objetivo es seguir creciendo como profesional, aportando soluciones innovadoras y de alto impacto en la ingeniería de sistemas."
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
