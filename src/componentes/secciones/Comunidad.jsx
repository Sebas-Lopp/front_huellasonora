// src/componentes/secciones/Comunidad.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Comunidad({ resenas, setResenas, usuarioActual, setMostrarLogin, agregarResenaBD }) {
  const [nuevaResena, setNuevaResena] = useState('');

  const publicarResena = (e) => {
    e.preventDefault();
    if (!usuarioActual) {
      setMostrarLogin(true);
      return;
    }

    if (nuevaResena.trim() !== '') {
      // 2. Preparamos el objeto EXACTAMENTE como lo espera tu Schema de FastAPI
      const rese = {
        usuario: `@${usuarioActual.nombre.replace(/\s+/g, '')}`,
        rol: usuarioActual.rol === 'admin' ? "Administrador" : "Miembro Nuevo",
        texto: nuevaResena,
        fecha: "Hace un momento", // O podrías usar new Date().toLocaleDateString()
        rating: 5
      };

      // 3. LLAMAMOS A LA FUNCIÓN QUE SE CONECTA A MYSQL
      agregarResenaBD(rese); 
      
      setNuevaResena('');
    }
  };

  return (
    <section id="comunidad" className="min-h-screen py-24 px-6 relative z-10 border-y border-slate-800"
      style={{
        backgroundImage: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.95), rgba(15, 23, 42, 0.85)), url("https://images.unsplash.com/photo-1459749411175-04bf5292ceea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-white mb-4">La <span className="text-purple-400">Comunidad</span></h2>
          <p className="text-slate-400">Lo que dicen los amantes del buen sonido sobre nosotros.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {resenas.map((resena, i) => (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} key={resena.id} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 relative group hover:border-purple-500/50 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-500 flex items-center justify-center text-white font-bold">{resena.usuario.charAt(1).toUpperCase()}</div>
                  <div>
                    <h4 className="text-white font-bold text-sm">{resena.usuario}</h4>
                    <p className={`text-xs ${resena.rol === 'Administrador' ? 'text-fuchsia-400' : 'text-purple-400'}`}>{resena.rol}</p>
                  </div>
                </div>
                <div className="flex text-yellow-500 text-sm">{'★'.repeat(resena.rating)}{'☆'.repeat(5-resena.rating)}</div>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-8">"{resena.texto}"</p>
              <p className="text-xs text-slate-500 absolute bottom-4 right-4">{resena.fecha}</p>
            </motion.div>
          ))}
        </div>
        
        <form onSubmit={publicarResena} className="mt-12 bg-slate-800/80 p-6 rounded-2xl border border-purple-500/20 max-w-2xl mx-auto text-center">
          <h3 className="text-xl font-bold text-white mb-4">Únete a la conversación</h3>
          {!usuarioActual ? (
            <div className="p-6 border border-dashed border-slate-600 rounded-xl">
              <p className="text-slate-400 mb-4">Necesitas iniciar sesión para compartir tus reseñas e interactuar.</p>
              <button type="button" onClick={() => setMostrarLogin(true)} className="px-6 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-bold transition-colors">Iniciar Sesión</button>
            </div>
          ) : (
            <>
              <textarea 
                value={nuevaResena} onChange={(e) => setNuevaResena(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-purple-500 outline-none mb-4 resize-none" rows="3" placeholder="¿Qué disco estás escuchando hoy?" required
              ></textarea>
              <button type="submit" className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold transition-colors">Publicar Reseña</button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}