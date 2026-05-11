// src/componentes/ui/ModalSubirEvento.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ModalSubirEvento({ cerrar, agregarEvento, usuarioActual }) {
  // 1. Agregamos 'imagen' al estado inicial del formulario
  const [form, setForm] = useState({ 
    titulo: '', 
    fecha: '', 
    lugar: '', 
    tipo: 'Toquín', 
    descripcion: '',
    imagen: '' // <--- Nuevo campo
  });

  const manejarSubmit = (e) => {
    e.preventDefault();
    const nuevo = {
      titulo: form.titulo,
      fecha: form.fecha,
      lugar: form.lugar,
      tipo: form.tipo,
      descripcion: form.descripcion,
      // 2. Usamos la imagen del formulario o una por defecto si está vacío
      imagen: form.imagen || "https://images.unsplash.com/photo-1470229722913-7c090be5f524",
      usuario: `@${usuarioActual.nombre.replace(/\s+/g, '')}`
    };
    agregarEvento(nuevo);
    cerrar();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex justify-center items-center px-4">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-slate-800 border border-fuchsia-500/30 p-8 rounded-3xl w-full max-w-lg relative shadow-2xl shadow-fuchsia-900/20 max-h-[90vh] overflow-y-auto hide-scrollbar">
        <button onClick={cerrar} className="absolute top-4 right-4 text-slate-400 hover:text-white">✕</button>
        <h3 className="text-2xl font-black text-white mb-2">Anunciar Evento</h3>
        <p className="text-slate-400 text-sm mb-6">Invita a la comunidad a tu próximo toquín o festival.</p>
        
        <form onSubmit={manejarSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Nombre del Evento</label>
            <input type="text" value={form.titulo} onChange={e=>setForm({...form, titulo: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500" required />
          </div>

          {/* --- NUEVO CAMPO DE IMAGEN --- */}
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">URL del Cartel / Imagen</label>
            <input 
              type="url" 
              placeholder="https://enlace-de-tu-imagen.jpg"
              value={form.imagen} 
              onChange={e=>setForm({...form, imagen: e.target.value})} 
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500" 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Fecha y Hora</label>
              <input type="text" placeholder="Ej. 12 de Julio, 8 PM" value={form.fecha} onChange={e=>setForm({...form, fecha: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500" required />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Tipo</label>
              <select value={form.tipo} onChange={e=>setForm({...form, tipo: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500 cursor-pointer">
                <option value="Toquín">Toquín</option><option value="Festival">Festival</option>
                <option value="Bazar">Bazar</option><option value="Masterclass">Masterclass</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Ubicación / Lugar</label>
            <input type="text" value={form.lugar} onChange={e=>setForm({...form, lugar: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500" required />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Descripción y Precio</label>
            <textarea value={form.descripcion} onChange={e=>setForm({...form, descripcion: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500 resize-none" rows="3" required></textarea>
          </div>
          <button type="submit" className="w-full py-3 bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-xl font-bold mt-4 transition-colors">Publicar Cartelera</button>
        </form>
      </motion.div>
    </div>
  );
}