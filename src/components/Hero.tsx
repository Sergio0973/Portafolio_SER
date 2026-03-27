import { motion } from 'motion/react';
import { ArrowRight, Zap, Github, Linkedin } from 'lucide-react';
import Perfil from '../image/Perfil.jpg';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20">
      {/* Background Energy Effect */}
      <div className="absolute inset-0 bg-cursed-gradient pointer-events-none" />
      
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 text-jjk-blue mb-4">
            <Zap className="w-5 h-5 glow-blue" />
            <span className="uppercase tracking-widest text-sm font-bold glow-blue">Dominando el flujo de datos</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
            <span className="block text-white">Sergio Andres</span>
            <span className="text-jjk-purple glow-purple">Serrano Rivero</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-xl font-light leading-relaxed">
            Desarrollador Backend especializado en sistemas robustos, escalables y automatización. 
            Controlando la energía de los datos para crear soluciones de alto impacto.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-8">
            <motion.a
              href="#proyectos"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-jjk-purple text-white font-bold rounded-lg border-glow-purple flex items-center gap-2 shadow-lg shadow-jjk-purple/20 text-center"
            >
              Ver Proyectos <ArrowRight className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-transparent border-2 border-jjk-blue text-jjk-blue font-bold rounded-lg hover:bg-jjk-blue/10 transition-all duration-300 text-center"
            >
              Contactar
            </motion.a>
          </div>

          <div className="flex gap-6 items-center">
            <motion.a
              href="https://github.com/Sergio0973"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5, color: '#6C63FF' }}
              className="text-gray-400 transition-colors"
            >
              <Github className="w-8 h-8" />
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/sergio-andres-s-b08b6911b/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5, color: '#8A2BE2' }}
              className="text-gray-400 transition-colors"
            >
              <Linkedin className="w-8 h-8" />
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            {/* Glow Rings */}
            <div className="absolute inset-0 rounded-full border-4 border-jjk-purple animate-pulse blur-md" />
            <div className="absolute inset-0 rounded-full border-2 border-jjk-blue animate-ping opacity-20" />

            <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-jjk-purple z-10 shadow-2xl shadow-jjk-purple/40 transition-all duration-700 hover:scale-105">
              <img
                src={Perfil}
                alt="Sergio Serrano - Cursed Energy"
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Floating Energy Particles */}
            <motion.div
              animate={{ y: [0, -20, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-10 left-1/2 w-4 h-4 bg-jjk-blue rounded-full blur-sm"
            />
            <motion.div
              animate={{ y: [0, -30, 0], opacity: [0, 0.8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
              className="absolute top-20 -right-10 w-3 h-3 bg-jjk-purple rounded-full blur-sm"
            />
          </div>
        </motion.div>
      </div>
      
      {/* Quote at bottom */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center opacity-30 italic">
        "El poder no está en la fuerza, sino en el control del sistema"
      </div>
    </section>
  );
}
