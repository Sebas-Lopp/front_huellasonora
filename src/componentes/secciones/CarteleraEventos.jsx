// src/componentes/secciones/CarteleraEventos.jsx
import React from 'react';
import { motion } from 'framer-motion';

export default function CarteleraEventos({ eventos, usuarioActual, setMostrarLogin, setMostrarSubirEvento }) {
  const manejarPublicar = () => {
    if (!usuarioActual) {
      setMostrarLogin(true);
    } else {
      setMostrarSubirEvento(true);
    }
  };

  // --- Mantenemos las Variantes de animación igual ---
  const variantesBlobs = {
    animacion1: {
      x: [0, 80, -40, 0],
      y: [0, -40, 80, 0],
      scale: [1, 1.2, 0.9, 1],
      // Ajustamos opacidad de animación para que sea más visible (0.4 a 0.8)
      opacity: [0.5, 0.8, 0.5], 
      transition: {
        duration: 15,
        repeat: Infinity,
        ease: "linear"
      }
    },
    animacion2: {
      x: [0, -60, 60, 0],
      y: [0, 60, -60, 0],
      scale: [1, 0.9, 1.1, 1],
      // Ajustamos opacidad de animación (0.3 a 0.7)
      opacity: [0.4, 0.7, 0.4],
      transition: {
        duration: 18,
        repeat: Infinity,
        ease: "linear",
        delay: 2
      }
    },
    animacionPulse: {
      opacity: [0.2, 0.5, 0.2], // Pulso más claro
      scale: [0.9, 1.1, 0.9],
      transition: {
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section 
      id="eventos" 
      className="py-24 px-6 relative bg-slate-950 border-t border-slate-800 overflow-hidden"
    >
      
      {/* --- Fondo Animado ACTUALIZADO (Colores más claros y vibrantes) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        
        {/* Brillo de fondo general más intenso */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(168,85,247,0.15),transparent_70%)]"></div>

        {/* Círculo Morado Brillante (Cambiado a purple-600 y más opacidad) */}
        <motion.div
          animate={variantesBlobs.animacion1}
          // bg-purple-600/60 y blur ligeramente menor para más concentración de luz
          className="absolute -top-40 -left-40 w-96 h-96 bg-purple-600/60 rounded-full blur-[110px]"
        />
        
        {/* Círculo Fucsia/Violeta Eléctrico (Cambiado a fuchsia-700 y más opacidad) */}
        <motion.div
          animate={variantesBlobs.animacion2}
          // bg-fuchsia-700/50
          className="absolute -bottom-20 -right-20 w-80 h-80 bg-fuchsia-700/50 rounded-full blur-[90px]"
        />

        {/* Brillo Central Pulsante más claro (Cambiado a purple-500) */}
        <motion.div
          animate={variantesBlobs.animacionPulse}
          // bg-purple-500/20 y blur-[120px]
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px]"
        />
      </div>

      {/* Contenido principal (Mantenemos z-10) */}
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-500 font-bold tracking-widest text-sm uppercase mb-2 block">
              Publicidad & Escena Local
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-white">Próximos <span className="text-purple-400">Tokines</span></h2>
            <p className="text-slate-400 mt-4 max-w-xl">Apoya la escena local. Descubre conciertos, bazares y reuniones, o publica tu propio evento para que la comunidad asista.</p>
          </motion.div>
          
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(168, 85, 247, 0.3)" }} 
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onClick={manejarPublicar}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-purple-300 border border-purple-500/50 rounded-xl font-bold flex items-center gap-2 transition-colors shrink-0 group shadow-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:rotate-90 transition-transform" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
            Anunciar Evento
          </motion.button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eventos.map((evento, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={evento.id} 
              // Aumentamos ligeramente la opacidad del fondo de la tarjeta (bg-slate-900/80) para contraste
              className="bg-slate-900/80 rounded-2xl overflow-hidden border border-slate-800 hover:border-purple-500/50 transition-all duration-300 group relative backdrop-blur-sm shadow-xl hover:shadow-purple-900/30"
            >
              <div className="h-48 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10"></div>
                <img src={evento.imagen} alt={evento.titulo} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80" />
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 bg-fuchsia-600/80 text-white text-xs font-bold uppercase tracking-wider rounded-full backdrop-blur-md">
                    {evento.tipo}
                  </span>
                </div>
              </div>
              
              <div className="p-6 relative z-20 -mt-10 bg-slate-900 rounded-t-3xl pt-8 flex flex-col h-full">
                <p className="text-purple-400 text-sm font-bold mb-2">{evento.fecha}</p>
                <h3 className="text-2xl font-black text-white mb-2 leading-tight group-hover:text-purple-300 transition-colors">{evento.titulo}</h3>
                
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                  {evento.lugar}
                </div>
                
                <p className="text-slate-400 text-sm mb-6 line-clamp-3 flex-grow">{evento.descripcion}</p>
                
                <div className="flex justify-between items-center border-t border-slate-800/50 pt-4 mt-auto">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center text-[10px] text-purple-300 border border-purple-500/30">
                      {evento.usuario ? evento.usuario.charAt(1).toUpperCase() : 'U'}
                    </div>
                    <span className="text-xs text-slate-500">Publicado por {evento.usuario || '@anonimo'}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}