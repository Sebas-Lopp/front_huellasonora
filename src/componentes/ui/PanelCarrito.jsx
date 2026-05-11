// src/componentes/ui/PanelCarrito.jsx
import React from 'react';
import { motion } from 'framer-motion';

export default function PanelCarrito({ carrito, removerDelCarrito, cerrar, total }) {
  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex justify-end">
      <motion.div 
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="w-full max-w-md bg-slate-900 h-full border-l border-purple-500/30 flex flex-col shadow-2xl shadow-purple-900/20"
      >
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900 z-10">
          <h2 className="text-2xl font-black text-white">Tu Carrito <span className="text-purple-400">({carrito.length})</span></h2>
          <button onClick={cerrar} className="text-slate-400 hover:text-white transition-colors bg-slate-800 rounded-full w-8 h-8 flex items-center justify-center">✕</button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-4 hide-scrollbar">
          {carrito.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
              <span className="text-6xl">🛒</span>
              <p>Tu carrito está vacío.</p>
              <button onClick={cerrar} className="px-6 py-2 bg-purple-600/20 text-purple-400 rounded-xl hover:bg-purple-600 hover:text-white transition-colors font-bold">Explorar Catálogo</button>
            </div>
          ) : (
            carrito.map((item) => (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} key={item.id} className="flex gap-4 bg-slate-800/50 p-3 rounded-xl border border-slate-700 relative group">
                <img src={item.imagen} alt={item.nombre} className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-grow">
                  <h4 className="text-white font-medium text-sm line-clamp-1">{item.nombre}</h4>
                  <p className="text-xs text-slate-400 mb-1">Cant: {item.cantidad}</p>
                  <p className="text-white font-bold">${item.precio * item.cantidad}</p>
                </div>
                <button onClick={() => removerDelCarrito(item.id)} className="absolute top-2 right-2 text-slate-500 hover:text-red-400 p-1 rounded-md transition-colors" title="Eliminar">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </motion.div>
            ))
          )}
        </div>

        {carrito.length > 0 && (
          <div className="p-6 bg-slate-800 border-t border-purple-500/30 shrink-0">
            <div className="flex justify-between text-slate-300 mb-4">
              <span className="font-medium">Total Estimado</span>
              <span className="font-black text-xl text-purple-400">${total.toFixed(2)} MXN</span>
            </div>
            <a href="#pago" onClick={cerrar} className="w-full block text-center py-4 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white rounded-xl font-black text-lg transition-all shadow-lg shadow-purple-900/50">
              Proceder al Pago
            </a>
          </div>
        )}
      </motion.div>
    </div>
  );
}