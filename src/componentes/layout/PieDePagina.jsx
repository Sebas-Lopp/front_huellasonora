// src/componentes/layout/PieDePagina.jsx
import React from 'react';

export default function PieDePagina() {
  return (
    <footer className="relative pt-24 pb-10 text-slate-400 text-sm overflow-hidden border-t border-purple-500/30"
      style={{
        backgroundImage: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.98), rgba(88, 28, 135, 0.6), rgba(15, 23, 42, 0.95)), url("https://images.unsplash.com/photo-1445985543470-41fba5c3144a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-70"></div>
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-fuchsia-600/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-purple-900 flex items-center justify-center">
                <span className="text-white font-bold text-sm">H</span>
              </div>
              <span className="font-bold text-white text-lg">Huella Sonora</span>
            </div>
            <p className="text-xs leading-relaxed mb-4 text-slate-500">
              La casa del sonido analógico. Compra, vende y descubre las mejores piezas de la historia musical en un solo lugar.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Categorías</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#catalogo" className="hover:text-purple-400 transition-colors">Vinilos y Cassettes</a></li>
              <li><a href="#catalogo" className="hover:text-purple-400 transition-colors">Guitarras y Bajos</a></li>
              <li><a href="#catalogo" className="hover:text-purple-400 transition-colors">Equipo de Audio DJ</a></li>
              <li><a href="#catalogo" className="hover:text-purple-400 transition-colors">Micrófonos Vintage</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Marcas Destacadas</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#catalogo" className="hover:text-purple-400 transition-colors">Fender Stratocaster</a></li>
              <li><a href="#catalogo" className="hover:text-purple-400 transition-colors">Pioneer DJ</a></li>
              <li><a href="#catalogo" className="hover:text-purple-400 transition-colors">Shure Pro Audio</a></li>
              <li><a href="#catalogo" className="hover:text-purple-400 transition-colors">Gibson Guitars</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Artistas de Culto</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#catalogo" className="hover:text-purple-400 transition-colors">Pink Floyd</a></li>
              <li><a href="#catalogo" className="hover:text-purple-400 transition-colors">Iron Maiden</a></li>
              <li><a href="#catalogo" className="hover:text-purple-400 transition-colors">Black Sabbath</a></li>
              <li><a href="#catalogo" className="hover:text-purple-400 transition-colors">Elefante</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 border-t border-slate-800/50 pt-8 text-xs">
          <p>© 2026 Huella Sonora. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-purple-400 transition-colors">Términos y Condiciones</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Aviso de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}