// src/componentes/ui/ChatBot.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatBot() {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState([{ emisor: 'bot', texto: '¡Hola! Bienvenido a Huella Sonora 🎵 ¿En qué te puedo ayudar hoy?' }]);
  const [input, setInput] = useState('');
  const [escribiendo, setEscribiendo] = useState(false);

  const enviarMensaje = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const nuevosMensajes = [...mensajes, { emisor: 'user', texto: input }];
    setMensajes(nuevosMensajes);
    setInput('');
    setEscribiendo(true);

    setTimeout(() => {
      let respuesta = "Disculpa, soy un bot en aprendizaje. ¿Podrías ser más específico? 🤖";
      const min = input.toLowerCase();
      
      if (min.includes('hola') || min.includes('buenas')) respuesta = "¡Hola! ¿Buscas algún vinilo clásico o necesitas ayuda con el envío?";
      else if (min.includes('precio') || min.includes('cuesta')) respuesta = "Los precios varían dependiendo de la rareza del producto. Puedes verlos todos explorando nuestro catálogo. 💿";
      else if (min.includes('envio') || min.includes('envío') || min.includes('llega')) respuesta = "El envío nacional tiene un costo fijo de $150.00 MXN y tarda de 3 a 5 días hábiles en llegar. 📦";
      else if (min.includes('pago') || min.includes('tarjeta') || min.includes('comprar')) respuesta = "Puedes pagar de forma 100% segura usando tu tarjeta de crédito o débito en la sección de 'Carrito'. 💳";
      else if (min.includes('gracias')) respuesta = "¡A ti! Que la música te acompañe siempre. 🎸";
      else if (min.includes('vinil') || min.includes('disco')) respuesta = "Contamos con verdaderas joyas en formato vinilo. Usa nuestros filtros en el Catálogo para encontrar a tu artista favorito.";
      
      setMensajes(prev => [...prev, { emisor: 'bot', texto: respuesta }]);
      setEscribiendo(false);
    }, 1500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      <AnimatePresence>
        {abierto && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="bg-slate-800 border border-purple-500/30 w-80 shadow-2xl shadow-purple-900/20 rounded-2xl mb-4 overflow-hidden flex flex-col"
            style={{ height: '400px' }}
          >
            <div className="bg-purple-600 p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-2"><span className="text-2xl">🤖</span><h3 className="font-bold">Asistente Sonoro</h3></div>
              <button onClick={() => setAbierto(false)} className="hover:text-purple-200 transition-colors">✕</button>
            </div>
            
            <div className="flex-grow p-4 overflow-y-auto space-y-3 hide-scrollbar bg-slate-900/50">
              {mensajes.map((msg, i) => (
                <div key={i} className={`flex ${msg.emisor === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.emisor === 'user' ? 'bg-purple-600 text-white rounded-br-sm' : 'bg-slate-700 text-slate-200 rounded-bl-sm'}`}>
                    {msg.texto}
                  </div>
                </div>
              ))}
              {escribiendo && (
                <div className="flex justify-start">
                  <div className="bg-slate-700 text-slate-200 p-3 rounded-2xl rounded-bl-sm text-sm flex gap-1 items-center">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={enviarMensaje} className="p-3 bg-slate-800 border-t border-slate-700 flex gap-2">
              <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Escribe tu duda..." className="flex-grow bg-slate-900 text-white text-sm rounded-xl px-3 py-2 outline-none focus:ring-1 focus:ring-purple-500 border border-slate-700" />
              <button type="submit" className="bg-purple-600 hover:bg-purple-500 text-white p-2 rounded-xl transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform rotate-90" viewBox="0 0 20 20" fill="currentColor"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => setAbierto(!abierto)}
        className="bg-purple-600 hover:bg-purple-500 text-white w-14 h-14 rounded-full shadow-lg shadow-purple-900/50 flex items-center justify-center text-2xl transition-colors border border-purple-400/30"
      >
        {abierto ? '✕' : '💬'}
      </motion.button>
    </div>
  );
}