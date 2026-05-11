// src/componentes/secciones/VistaAdministrador.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VistaAdministrador({ productos, setProductos, productosPendientes, setProductosPendientes,agregarProductoDirecto, aprobarProducto}) {
  const [pestaña, setPestaña] = useState('solicitudes'); // 'solicitudes', 'inventario', 'agregar'
  const [form, setForm] = useState({ nombre: '', artista: '', genero: 'Metal', precio: '', stock: '', imagen: '', descripcion: '' });

  const aprobarProductoBD = async (productoId) => {
  try {
    // 1. Le decimos al backend (MySQL) que lo apruebe
    const respuesta = await fetch(`${URL_API}/productos/${productoId}/aprobar`, {
      method: "PUT"
    });

    if (respuesta.ok) {
      const productoYaAprobado = await respuesta.json();

      // 2. SACAMOS el producto de la lista de pendientes (desaparece del panel admin)
      setProductosPendientes((pendientesActuales) => 
        pendientesActuales.filter(p => p.id !== productoId)
      );

      // 3. METEMOS el producto en la lista principal (Aparece en el Catálogo inmediatamente)
      setProductos((productosActuales) => [productoYaAprobado, ...productosActuales]);

      alert("¡Producto aprobado! Ya es visible en el catálogo de la tienda.");
    }
  } catch (error) {
    console.error("Error al aprobar el producto:", error);
  }
};

  const rechazarProducto = (id) => {
    setProductosPendientes(productosPendientes.filter(p => p.id !== id));
  };

  const manejarAgregarDirecto = (e) => {
    e.preventDefault();
    const nuevo = {
      // Quitamos el id: Date.now() porque MySQL lo genera solo
      nombre: form.nombre,
      artista: form.artista,
      genero: form.genero,
      precio: parseFloat(form.precio),
      stock: parseInt(form.stock),
      imagen: form.imagen || "https://images.unsplash.com/photo-1514525253161-7a46d19cd819",
      rating: 5,
      descripcion: form.descripcion || "Artículo agregado por Administración."
    };
    agregarProductoDirecto(nuevo);
    setForm({ nombre: '', artista: '', genero: 'Metal', precio: '', stock: '', imagen: '', descripcion: '' });
    alert("¡Producto añadido al catálogo directamente!");
    setPestaña('inventario');
  };

  return (
    <div className="pt-28 px-6 min-h-screen max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-slate-800 pb-4 gap-4">
        <div>
          <h2 className="text-3xl font-black text-white">Panel de <span className="text-fuchsia-400">Control</span></h2>
          <p className="text-slate-400 text-sm">Gestiona el inventario de la tienda y aprueba artículos de la comunidad.</p>
        </div>
        <div className="flex gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button onClick={() => setPestaña('solicitudes')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${pestaña === 'solicitudes' ? 'bg-fuchsia-600 text-white' : 'text-slate-400 hover:text-white'}`}>
            Solicitudes ({productosPendientes.length})
          </button>
          <button onClick={() => setPestaña('inventario')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${pestaña === 'inventario' ? 'bg-fuchsia-600 text-white' : 'text-slate-400 hover:text-white'}`}>
            Inventario ({productos.length})
          </button>
          <button onClick={() => setPestaña('agregar')} className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${pestaña === 'agregar' ? 'bg-fuchsia-600 text-white' : 'text-slate-400 hover:text-white'}`}>
            + Publicar Directo
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {pestaña === 'solicitudes' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} key="solicitudes">
            {productosPendientes.length === 0 ? (
              <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800 border-dashed">
                <span className="text-6xl mb-4 block">🙌</span>
                <h3 className="text-xl font-bold text-white mb-2">Todo al día</h3>
                <p className="text-slate-400">No hay productos pendientes por revisión.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {productosPendientes.map(prod => (
                  <div key={prod.id} className="bg-slate-800 rounded-2xl border border-slate-700 flex flex-col sm:flex-row overflow-hidden shadow-lg shadow-black/50">
                    <img src={prod.imagen} className="w-full sm:w-40 h-40 sm:h-auto object-cover" alt={prod.nombre} />
                    <div className="p-4 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-2">
                         <span className="text-xs font-bold text-purple-400 bg-purple-400/10 px-2 py-1 rounded-md">{prod.genero}</span>
                         <span className="text-xs text-slate-500">Autor: Vendedor Local</span>
                      </div>
                      <h4 className="text-lg font-bold text-white leading-tight mb-1">{prod.nombre}</h4>
                      <p className="text-sm text-slate-400 mb-4">{prod.artista}</p>
                      
                      <div className="mt-auto flex items-end justify-between border-t border-slate-700 pt-3">
                         <div>
                           <p className="text-xs text-slate-500">Precio propuesto</p>
                           <p className="text-white font-bold">${prod.precio} <span className="text-xs text-slate-400">MXN</span></p>
                         </div>
                         <div className="flex gap-3 mt-4">
                          <button 
                            // CAMBIADO: p.id !== prod.id
                            onClick={() => setProductosPendientes(productosPendientes.filter(p => p.id !== prod.id))}
                            className="px-4 py-2 border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold rounded-lg transition-colors"
                          >
                            Rechazar
                          </button>
                          
                          <button 
                            // CAMBIADO: prod.id
                            onClick={() => aprobarProducto(prod.id)} 
                            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg transition-colors"
                          >
                            Aprobar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {pestaña === 'inventario' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} key="inventario">
            <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-900/80 text-slate-400 text-xs uppercase tracking-wider border-b border-slate-700">
                      <th className="p-4 font-medium">Producto</th>
                      <th className="p-4 font-medium">Categoría</th>
                      <th className="p-4 font-medium">Precio</th>
                      <th className="p-4 font-medium">Stock Disponible</th>
                      <th className="p-4 font-medium text-right">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-700/50">
                    {productos.map(prod => (
                      <tr key={prod.id} className="hover:bg-slate-700/30 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <img src={prod.imagen} className="w-10 h-10 rounded-md object-cover" alt="" />
                          <div>
                            <p className="text-sm font-bold text-white line-clamp-1">{prod.nombre}</p>
                            <p className="text-xs text-slate-500">{prod.artista}</p>
                          </div>
                        </td>
                        <td className="p-4 text-sm text-slate-300">{prod.genero}</td>
                        <td className="p-4 text-sm text-white font-medium">${prod.precio}</td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-bold ${prod.stock > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${prod.stock > 0 ? 'bg-emerald-400' : 'bg-red-400'}`}></span>
                            {prod.stock} uds.
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-xs text-purple-400 bg-purple-400/10 px-2 py-1 rounded-lg border border-purple-500/20">Publicado</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {pestaña === 'agregar' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} key="agregar">
            <div className="bg-slate-800 border border-fuchsia-500/30 p-8 rounded-3xl w-full max-w-3xl shadow-xl shadow-fuchsia-900/10">
              <h3 className="text-2xl font-black text-white mb-2">Publicación Directa</h3>
              <p className="text-slate-400 text-sm mb-6">Agrega un artículo nuevo a nombre de la tienda matriz.</p>
              
              <form onSubmit={manejarAgregarDirecto} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Nombre del Artículo</label>
                    <input type="text" value={form.nombre} onChange={e=>setForm({...form, nombre: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500" required />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Artista o Marca Oficial</label>
                    <input type="text" value={form.artista} onChange={e=>setForm({...form, artista: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500" required />
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Categoría</label>
                    <select value={form.genero} onChange={e=>setForm({...form, genero: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500 cursor-pointer">
                      <option value="Metal">Metal</option><option value="Rock Clásico">Rock Clásico</option>
                      <option value="Rock en Español">Rock en Español</option><option value="Instrumentos">Instrumentos</option>
                      <option value="Equipo">Equipo de Audio</option>
                      <option value="Hip-Hop">Hip-Hop</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Precio (MXN)</label>
                    <input type="number" min="1" value={form.precio} onChange={e=>setForm({...form, precio: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500" required />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Unidades (Stock)</label>
                    <input type="number" min="0" value={form.stock} onChange={e=>setForm({...form, stock: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500" required />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">URL de Imagen (Opcional)</label>
                  <input type="url" placeholder="https://..." value={form.imagen} onChange={e=>setForm({...form, imagen: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500" />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Descripción del Producto</label>
                  <textarea value={form.descripcion} onChange={e=>setForm({...form, descripcion: e.target.value})} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:ring-2 focus:ring-fuchsia-500 resize-none" rows="3"></textarea>
                </div>

                <div className="pt-2 flex justify-end">
                  <button type="submit" className="px-8 py-3 bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-xl font-bold transition-colors shadow-lg shadow-fuchsia-900/30">
                    Publicar Directamente
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}