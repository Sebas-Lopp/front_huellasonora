// src/componentes/ui/ModalSubirProducto.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ModalSubirProducto({ cerrar, agregarProducto }) {
  const [form, setForm] = useState({ nombre: '', artista: '', genero: 'Metal', precio: '', stock: '' });

  const manejarSubmit = (e) => {
    e.preventDefault();
    const nuevo = {
      id: Date.now(),
      nombre: form.nombre,
      artista: form.artista,
      genero: form.genero,
      precio: parseFloat(form.precio),
      stock: parseInt(form.stock),
      imagen: "https://images.unsplash.com/photo-1619983081563-430f63602796?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 0, // Pendiente de calificación
      descripcion: "Producto enviado a revisión por un usuario de la comunidad."
    };
    agregarProducto(nuevo);
    cerrar();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex justify-center items-center px-4">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-slate-800 border border-emerald-500/30 p-8 rounded-3xl w-full max-w-lg relative shadow-2xl shadow-emerald-900/20 max-h-[90vh] overflow-y-auto hide-scrollbar">
        <button onClick={cerrar} className="absolute top-4 right-4 text-slate-400 hover:text-white">✕</button>
        <h3 className="text-2xl font-black text-white mb-2">Someter a Revisión</h3>
        <p className="text-slate-400 text-sm mb-6">El producto será evaluado por un administrador antes de publicarse.</p>
        
        <form onSubmit={manejarSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Nombre del Artículo</label>
            <input type="text" value={form.nombre} onChange={e=>setForm({...form, nombre: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-emerald-500" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Artista / Marca</label>
              <input type="text" value={form.artista} onChange={e=>setForm({...form, artista: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-emerald-500" required />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Categoría</label>
              <select value={form.genero} onChange={e=>setForm({...form, genero: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer">
                <option value="Metal">Metal</option><option value="Rock Clásico">Rock Clásico</option>
                <option value="Rock en Español">Rock en Español</option><option value="Instrumentos">Instrumentos</option>
                <option value="Equipo">Equipo de Audio</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Precio (MXN)</label>
              <input type="number" min="1" value={form.precio} onChange={e=>setForm({...form, precio: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-emerald-500" required />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Unidades (Stock)</label>
              <input type="number" min="1" value={form.stock} onChange={e=>setForm({...form, stock: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-emerald-500" required />
            </div>
          </div>
          <button type="submit" className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold mt-4 transition-colors">Enviar a Revisión</button>
        </form>
      </motion.div>
    </div>
  );
}