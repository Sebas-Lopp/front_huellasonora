// src/componentes/ui/ModalDetalleProducto.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ModalDetalleProductoo({ producto, cerrar, agregarAlCarrito }) {
  const [cantidad, setCantidad] = useState(1);

  if (!producto) return null;

  const manejarCantidad = (delta) => {
    let nueva = cantidad + delta;
    if(nueva < 1) nueva = 1;
    if(nueva > producto.stock) nueva = producto.stock;
    setCantidad(nueva);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex justify-center items-center px-4" onClick={cerrar}>
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-800 border border-purple-500/30 rounded-3xl w-full max-w-4xl relative shadow-2xl shadow-purple-900/20 overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
      >
        <button onClick={cerrar} className="absolute top-4 right-4 z-20 bg-slate-900/50 hover:bg-slate-900 text-white w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors">✕</button>
        
        <div className="md:w-1/2 h-64 md:h-auto relative">
          <img src={producto.imagen} alt={producto.nombre} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent md:hidden"></div>
          <div className="absolute top-4 left-4">
             <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-slate-900/80 text-purple-300 rounded-full border border-purple-500/30 backdrop-blur-md">
               {producto.genero}
             </span>
          </div>
        </div>

        <div className="md:w-1/2 p-8 flex flex-col overflow-y-auto hide-scrollbar">
          <p className="text-purple-400 font-medium mb-1">{producto.artista}</p>
          <h3 className="text-3xl font-black text-white mb-2 leading-tight">{producto.nombre}</h3>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex text-yellow-500 text-sm">
              {'★'.repeat(producto.rating || 5)}{'☆'.repeat(5-(producto.rating || 5))}
            </div>
            {producto.stock > 0 ? (
              <span className="px-2 py-1 text-xs font-bold rounded-md flex items-center gap-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/50">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                {producto.stock} en stock
              </span>
            ) : (
              <span className="px-2 py-1 text-xs font-bold rounded-md bg-red-500/20 text-red-400 border border-red-500/50">Agotado</span>
            )}
          </div>

          <div className="mb-8">
            <h4 className="text-slate-300 font-bold mb-2">Descripción del Artículo</h4>
            <p className="text-slate-400 text-sm leading-relaxed">
              {producto.descripcion || "Un artículo de alta calidad para los verdaderos amantes de la música. Restaurado y verificado por nuestros expertos."}
            </p>
          </div>

          <div className="mt-auto">
            <div className="flex justify-between items-end mb-6 border-t border-slate-700 pt-6">
              <div>
                <p className="text-xs text-slate-400 mb-1">Precio total</p>
                <h2 className="text-4xl font-black text-white">${(producto.precio * cantidad).toFixed(2)} <span className="text-lg font-normal text-slate-400">MXN</span></h2>
              </div>
              
              {producto.stock > 0 && (
                <div className="flex items-center bg-slate-900 rounded-xl border border-slate-700 p-1">
                  <button onClick={() => manejarCantidad(-1)} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white text-xl">-</button>
                  <span className="text-lg font-bold w-8 text-center text-white">{cantidad}</span>
                  <button onClick={() => manejarCantidad(1)} className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white text-xl">+</button>
                </div>
              )}
            </div>

            <button 
              onClick={() => { agregarAlCarrito(producto, cantidad); cerrar(); }}
              disabled={producto.stock === 0}
              className={`w-full py-4 rounded-xl font-black text-lg transition-all flex justify-center items-center gap-2 ${producto.stock > 0 ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white shadow-lg shadow-purple-900/50 hover:scale-[1.02]' : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              {producto.stock > 0 ? 'Añadir al Carrito' : 'Sin unidades disponibles'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}