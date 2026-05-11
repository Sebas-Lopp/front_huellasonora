// src/componentes/secciones/SeparadorFrases.jsx
import React from 'react';
import { motion } from 'framer-motion';

const frasesMusicales = [
  {
    id: 1,
    cita: "Una cosa buena de la música es que cuando te golpea, no sientes dolor.",
    autor: "Bob Marley",
    imagen: "https://3.bp.blogspot.com/-F7bUpm5WG4Q/ThMo9IgJHDI/AAAAAAAAAqo/Jf6MPDpSzb0/s1600/Biography%2BBob%2BMarley%2B-Singer%2BReggae.jpg" 
  },
  {
    id: 2,
    cita: "El rock and roll no es solo un estilo musical, es una actitud.",
    autor: "Joey Ramone",
    imagen: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    cita: "Poder decir adiós es crecer. Usa el amor como un puente.",
    autor: "Gustavo Cerati",
    imagen: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: 4,
    cita: "No seré una estrella de rock. Seré una leyenda.",
    autor: "Freddie Mercury",
    imagen: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=150&auto=format&fit=crop&q=80"
  }
];

export default function SeparadorFrases() {
  return (
    // CAMBIOS AQUI: Cambié py-16 por py-28 md:py-32 y agregué min-h-[35vh] flex items-center
    // Esto asegura que la banda sea muy ancha verticalmente y centre su contenido.
    <div className="relative z-20 py-28 md:py-32 min-h-[35vh] flex items-center shadow-2xl overflow-hidden border-y border-fuchsia-500/20">
      
      {/* 1. IMAGEN DE FONDO PSICODÉLICA */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1604871000636-074fa5117945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      ></div>

      {/* 2. OVERLAY OSCURO */}
      <div className="absolute inset-0 z-0 bg-slate-950/70 backdrop-blur-[3px]"></div>

      {/* 3. CONTENIDO (Frases) */}
      <div className="relative z-10 max-w-[90rem] w-full mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          
          {frasesMusicales.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="flex items-center gap-5 bg-slate-900/40 p-4 rounded-2xl border border-white/5 backdrop-blur-sm shadow-xl"
            >
              <div className="relative shrink-0">
                <div className="absolute inset-0 bg-fuchsia-500 rounded-full blur opacity-50"></div>
                <img 
                  src={item.imagen} 
                  alt={item.autor} 
                  className="w-16 h-16 rounded-full object-cover border border-purple-400/50 relative z-10"
                />
              </div>
              
              <div>
                <p className="text-white text-sm italic leading-relaxed mb-2 font-serif drop-shadow-md">
                  "{item.cita}"
                </p>
                <p className="text-fuchsia-400 text-xs font-black uppercase tracking-widest drop-shadow-md">
                  — {item.autor}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </div>
  );
}