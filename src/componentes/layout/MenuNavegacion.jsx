// src/componentes/layout/MenuNavegacion.jsx
import React from 'react';
import { motion } from 'framer-motion';

export default function MenuNavegacion({ 
  cantidadCarrito, 
  usuarioActual, 
  setMostrarLogin, 
  setMostrarSubirProducto, 
  cerrarSesion, 
  setMostrarPanelCarrito, 
  setVistaAdmin, 
  vistaAdmin 
}) {
  return (
    <nav className="fixed top-0 w-full z-40 bg-slate-900/80 backdrop-blur-md border-b border-purple-800/50 px-6 py-4 flex justify-between items-center transition-all duration-300">
      <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 cursor-pointer" onClick={() => setVistaAdmin(false)}>
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-purple-400 flex items-center justify-center">
          <span className="text-white font-bold text-xl">H</span>
        </div>
        <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-purple-200 m-0 hidden sm:block">
          Huella Sonora {vistaAdmin && <span className="text-emerald-400 text-sm ml-2">ADMIN</span>}
        </h1>
      </motion.div>
      
      {!vistaAdmin && (
        <div className="hidden lg:flex gap-8 items-center">
          {['Inicio', 'Catálogo', 'Eventos', 'Comunidad'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-slate-300 hover:text-purple-400 font-medium transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>
      )}
      
      <div className="flex items-center gap-4 sm:gap-6">
        {!vistaAdmin && (
          <button onClick={() => setMostrarPanelCarrito(true)} className="relative text-slate-300 hover:text-purple-400 transition-colors cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cantidadCarrito > 0 && (
              <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-slate-900 shadow-lg animate-pulse">
                {cantidadCarrito}
              </span>
            )}
          </button>
        )}

        {usuarioActual ? (
          <div className="flex items-center gap-4">
            {usuarioActual.rol === 'admin' && !vistaAdmin && (
              <button 
                onClick={() => setVistaAdmin(true)}
                className="hidden sm:flex items-center gap-1 text-xs font-bold text-fuchsia-400 border border-fuchsia-500/50 hover:bg-fuchsia-500/10 px-3 py-1.5 rounded-lg transition-colors"
              >
                Panel Admin
              </button>
            )}
            {vistaAdmin && (
              <button 
                onClick={() => setVistaAdmin(false)}
                className="hidden sm:flex items-center gap-1 text-xs font-bold text-slate-400 border border-slate-500/50 hover:bg-slate-500/10 px-3 py-1.5 rounded-lg transition-colors"
              >
                Volver a Tienda
              </button>
            )}
            {!vistaAdmin && usuarioActual.rol !== 'admin' && (
              <button 
                onClick={() => setMostrarSubirProducto(true)}
                className="hidden sm:block text-xs font-bold text-emerald-400 border border-emerald-500/50 hover:bg-emerald-500/10 px-3 py-1.5 rounded-lg transition-colors"
              >
                + Subir Producto
              </button>
            )}

            <div className="flex items-center gap-2 group relative">
              <div className={`w-8 h-8 rounded-full bg-slate-800 border ${usuarioActual.rol === 'admin' ? 'border-fuchsia-500/50 text-fuchsia-300' : 'border-purple-500/50 text-purple-300'} flex items-center justify-center font-bold cursor-pointer`}>
                {usuarioActual.nombre.charAt(0).toUpperCase()}
              </div>
              <div className="hidden group-hover:block absolute top-full right-0 mt-2 bg-slate-800 border border-slate-700 rounded-xl shadow-xl p-2 min-w-[150px]">
                <p className="text-sm font-bold text-white px-2 py-1 border-b border-slate-700 mb-1">Hola, {usuarioActual.nombre}</p>
                {usuarioActual.rol === 'admin' && (
                   <button onClick={() => setVistaAdmin(!vistaAdmin)} className="sm:hidden w-full text-left px-2 py-2 text-xs text-fuchsia-400 hover:bg-slate-700 rounded-lg">
                     {vistaAdmin ? 'Ir a Tienda' : 'Panel Admin'}
                   </button>
                )}
                {!vistaAdmin && usuarioActual.rol !== 'admin' && (
                  <button onClick={() => setMostrarSubirProducto(true)} className="sm:hidden w-full text-left px-2 py-2 text-xs text-emerald-400 hover:bg-slate-700 rounded-lg">Subir Producto</button>
                )}
                <button onClick={() => { cerrarSesion(); setVistaAdmin(false); }} className="w-full text-left px-2 py-2 text-xs text-red-400 hover:bg-slate-700 rounded-lg">Cerrar Sesión</button>
              </div>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => setMostrarLogin(true)}
            className="text-sm font-bold bg-purple-600/20 text-purple-400 border border-purple-500/50 hover:bg-purple-600 hover:text-white px-4 py-2 rounded-xl transition-all"
          >
            Iniciar Sesión
          </button>
        )}
      </div>
    </nav>
  );
}