// src/componentes/ui/ModalLogin.jsx

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ModalLogin({ cerrar, iniciarSesion, registrarUsuario }) {
  const [esRegistro, setEsRegistro] = useState(false);
  const [form, setForm] = useState({ nombre: '', correo: '', password: '' });

  const manejarSubmit = async (e) => {
    e.preventDefault();

    if (esRegistro) {
      // Intentamos guardar en la base de datos
      const exito = await registrarUsuario(form);
      if (exito) {
        iniciarSesion({ nombre: form.nombre, rol: "usuario" });
        cerrar();
      }
    } else {
      // Lógica de entrada normal
      const esAdmin = form.nombre.trim().toLowerCase() === 'admin';
      iniciarSesion({ 
        nombre: form.nombre || "Usuario", 
        rol: esAdmin ? "admin" : "vendedor" 
      });
      cerrar();
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex justify-center items-center px-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        className="bg-slate-800 border border-purple-500/30 p-8 rounded-3xl w-full max-w-md relative"
      >
        <button onClick={cerrar} className="absolute top-4 right-4 text-slate-400 hover:text-white">✕</button>
        
        <h3 className="text-2xl font-black text-white mb-2">
          {esRegistro ? 'Crea tu cuenta' : 'Bienvenido de vuelta'}
        </h3>
        
        <form onSubmit={manejarSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Nombre / Usuario</label>
            <input 
              type="text" 
              value={form.nombre} 
              onChange={(e) => setForm({...form, nombre: e.target.value})} 
              className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg text-white"
              placeholder="Ej. AlexRock"
              required
            />
          </div>

          <AnimatePresence>
            {esRegistro && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                <label className="block text-xs font-medium text-slate-400 mb-1">Correo Electrónico</label>
                <input 
                  type="email" 
                  value={form.correo} 
                  onChange={(e) => setForm({...form, correo: e.target.value})} 
                  className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg text-white"
                  placeholder="tu@correo.com"
                  required
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Contraseña</label>
            <input 
              type="password" 
              value={form.password} 
              onChange={(e) => setForm({...form, password: e.target.value})} 
              className="w-full bg-slate-900 border border-slate-700 p-2 rounded-lg text-white"
              placeholder="********"
              required
            />
          </div>

          <button type="submit" className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold transition-colors">
            {esRegistro ? 'Registrarme' : 'Entrar'}
          </button>
        </form>

        <p className="text-center text-slate-400 text-sm mt-6">
          {esRegistro ? '¿Ya tienes una cuenta?' : '¿No tienes cuenta?'}
          <button 
            onClick={() => setEsRegistro(!esRegistro)} 
            className="text-purple-400 hover:text-purple-300 font-bold ml-2"
          >
            {esRegistro ? 'Inicia sesión' : 'Regístrate aquí'}
          </button>
        </p>
      </motion.div>
    </div>
  );
}