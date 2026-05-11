// src/componentes/secciones/Pago.jsx
import React from 'react';
import { motion } from 'framer-motion';

export default function Pago({ carrito, removerDelCarrito }) {
  const subtotal = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  const envio = subtotal > 0 ? 150 : 0;
  const total = subtotal + envio;

  return (
    <section id="pago" className="py-24 px-6 min-h-screen flex items-center relative border-t border-slate-800"
      style={{
        backgroundImage: 'linear-gradient(to bottom, rgba(15, 23, 42, 1) 0%, rgba(15, 23, 42, 0.4) 30%, rgba(15, 23, 42, 0.4) 70%, rgba(15, 23, 42, 1) 100%), url("https://images.unsplash.com/photo-1598653222000-6b7b7a552625?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="max-w-4xl mx-auto w-full grid md:grid-cols-2 gap-12 items-start relative z-10">
        
        <div className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 max-h-[600px] flex flex-col backdrop-blur-md">
          <h2 className="text-2xl font-black text-white mb-6">Tu Carrito ({carrito.length})</h2>
          
          <div className="space-y-4 mb-6 overflow-y-auto pr-2 flex-grow hide-scrollbar">
            {carrito.length === 0 ? (
              <div className="text-center py-10 text-slate-500">
                <p>Tu carrito está vacío.</p>
                <a href="#catalogo" className="text-purple-400 hover:underline text-sm mt-2 block">Ir al catálogo</a>
              </div>
            ) : (
              carrito.map((item) => (
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} key={item.id} className="flex gap-4 items-center bg-slate-900/50 p-3 rounded-xl relative group">
                  <div className="w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center overflow-hidden">
                    <img src={item.imagen} alt={item.nombre} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="text-white font-medium text-sm line-clamp-1">{item.nombre}</h4>
                    <p className="text-xs text-slate-400">Cant: {item.cantidad}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold">${item.precio * item.cantidad}</p>
                    <button onClick={() => removerDelCarrito(item.id)} className="text-xs text-red-400 hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity">Quitar</button>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          <div className="border-t border-slate-700 pt-4 space-y-2 shrink-0">
            <div className="flex justify-between text-slate-400 text-sm"><span>Subtotal</span><span>${subtotal.toFixed(2)} MXN</span></div>
            <div className="flex justify-between text-slate-400 text-sm"><span>Envío (Nacional)</span><span>${envio.toFixed(2)} MXN</span></div>
            <div className="flex justify-between text-white font-black text-xl mt-4 pt-4 border-t border-slate-700">
              <span>Total</span><span className="text-purple-400">${total.toFixed(2)} MXN</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-800 p-8 rounded-3xl border border-purple-500/30 shadow-2xl shadow-purple-900/20 relative overflow-hidden backdrop-blur-md">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl"></div>
          <h2 className="text-2xl font-black text-white mb-2 relative z-10">Pago Seguro</h2>
          <p className="text-slate-400 text-sm mb-8 relative z-10">Tus datos están encriptados y protegidos.</p>

          <form className="space-y-5 relative z-10" onSubmit={(e) => { e.preventDefault(); if(total > 0) alert('¡Simulación de pago exitosa!'); else alert('Agrega productos primero.'); }}>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wide">Titular de la Tarjeta</label>
              <input type="text" placeholder="Juan Pérez" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-purple-500 outline-none transition-all" required={total > 0} />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wide">Número de Tarjeta</label>
              <div className="relative">
                <input type="text" placeholder="0000 0000 0000 0000" maxLength="19" className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-4 pr-12 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-purple-500 outline-none transition-all font-mono" required={total > 0} />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1"><div className="w-6 h-4 bg-red-500 rounded-sm opacity-80"></div><div className="w-6 h-4 bg-orange-400 rounded-sm opacity-80 -ml-3 mix-blend-multiply"></div></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wide">Vencimiento</label>
                <input type="text" placeholder="MM/AA" maxLength="5" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-purple-500 outline-none transition-all font-mono text-center" required={total > 0} />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5 uppercase tracking-wide">CVC</label>
                <input type="password" placeholder="•••" maxLength="3" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-600 focus:ring-2 focus:ring-purple-500 outline-none transition-all font-mono text-center tracking-widest" required={total > 0} />
              </div>
            </div>
            <motion.button whileHover={{ scale: total > 0 ? 1.02 : 1 }} whileTap={{ scale: total > 0 ? 0.98 : 1 }} className={`w-full py-4 mt-4 text-white rounded-xl font-black text-lg transition-all border ${total > 0 ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 shadow-lg shadow-purple-900/50 border-purple-400/20 cursor-pointer' : 'bg-slate-700 border-slate-600 text-slate-400 cursor-not-allowed'}`} type="submit" disabled={total === 0}>
              Pagar ${total.toFixed(2)}
            </motion.button>
          </form>
        </div>
      </div>
    </section>
  );
}