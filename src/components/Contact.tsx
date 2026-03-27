import { motion } from 'motion/react';
import { Mail, Phone, Send } from 'lucide-react';
import Gojo4 from '../image/Gojo4.jpg';

export default function Contact() {
  return (
    <section
      id="contacto"
      className="py-24 px-6 relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${Gojo4})` }}
    >
      <div className="absolute inset-0 bg-black/25" />
      {/* Background Energy Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-jjk-purple/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Ritual de <span className="text-jjk-purple glow-purple">Contacto</span>
          </h2>
          <p className="text-gray-400">¿Listo para invocar un nuevo proyecto? Envíame un mensaje.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-black/70 p-8 rounded-2xl border border-jjk-blue/60 shadow-2xl shadow-jjk-blue/30 backdrop-blur-md">
              <h3 className="text-2xl font-bold mb-6 text-jjk-blue glow-blue">Información</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="p-3 bg-jjk-blue/10 rounded-lg text-jjk-blue group-hover:bg-jjk-blue group-hover:text-white transition-all">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Email</p>
                    <p className="text-lg font-medium">sandres.0973@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="p-3 bg-jjk-purple/10 rounded-lg text-jjk-purple group-hover:bg-jjk-purple group-hover:text-white transition-all">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Teléfono</p>
                    <p className="text-lg font-medium">+57 3172999470</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 border-l-4 border-jjk-purple bg-black/70 text-white italic shadow-2xl shadow-jjk-purple/20 backdrop-blur-md">
              "El flujo de datos nunca se detiene, y mi respuesta tampoco lo hará."
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <form className="bg-black/70 p-8 rounded-2xl border border-jjk-purple/60 shadow-2xl shadow-jjk-purple/30 backdrop-blur-md space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Nombre</label>
                <input 
                  type="text" 
                  placeholder="Tu nombre"
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-jjk-purple transition-colors"
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Email</label>
                <input 
                  type="email" 
                  placeholder="tu@email.com"
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-jjk-purple transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Mensaje</label>
                <textarea 
                  rows={4}
                  placeholder="Escribe tu conjuro..."
                  className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 focus:outline-none focus:border-jjk-purple transition-colors resize-none"
                ></textarea>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-jjk-purple text-white font-bold rounded-lg border-glow-purple flex items-center justify-center gap-2 shadow-lg shadow-jjk-purple/20"
              >
                Enviar Mensaje <Send className="w-5 h-5" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
