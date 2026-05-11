// src/componentes/secciones/Catalogo.jsx
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Catalogo({ productos, agregarAlCarrito, setProductoSeleccionado }) {
  const [filtro_genero, modificar_filtro_genero] = useState('Todos');
  const [filtro_artista, modificar_filtro_artista] = useState('');
  const [cantidadesAgregar, setCantidadesAgregar] = useState({});
  
  // NUEVO: Referencia para el contenedor de scroll
  const scrollRef = useRef(null);

  const manejarCantidad = (id, delta, max) => {
    const actual = cantidadesAgregar[id] || 1;
    let nueva = actual + delta;
    if(nueva < 1) nueva = 1;
    if(nueva > max) nueva = max;
    setCantidadesAgregar({...cantidadesAgregar, [id]: nueva});
  };

  // NUEVA FUNCIÓN: Para mover el scroll a la izquierda o derecha
  const desplazar = (direccion) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      // Se desplaza el ancho visible del contenedor
      const cantidad = direccion === 'izquierda' ? -current.offsetWidth : current.offsetWidth;
      current.scrollBy({ left: cantidad, behavior: 'smooth' });
    }
  };

  const productos_filtrados = productos.filter(producto => {
    if (!producto.aprobado) return false; 
    const coincide_genero = filtro_genero === 'Todos' || producto.genero === filtro_genero;
    const coincide_artista = producto.artista.toLowerCase().includes(filtro_artista.toLowerCase());
    return coincide_genero && coincide_artista;
  });

  const estiloFondo = {
    backgroundImage: `linear-gradient(to bottom, rgba(88, 28, 135, 0.6) 0%, rgba(15, 23, 42, 0.95) 100%), url("https://imagenes.elpais.com/resizer/v2/D342BVF53NH7DIQMGESCP23GUU.jpg?auth=8c7676cd92ba04b2a90138bcd8a39fda6e866a0f37204e01efbb60e0b54aa11e&width=1200")`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'
  };

  return (
    <section 
      id="catalogo" 
      className="min-h-screen py-24 px-6 relative z-10 border-t border-slate-800"
      style={estiloFondo}
    >
      <div className="absolute inset-0 bg-black/20 -z-10"></div>

      <div className="max-w-7xl mx-auto relative z-20">
        <div className="text-center mb-12">
          <span className="text-purple-300 font-bold tracking-widest text-sm uppercase mb-2 block">Nuestra Tienda</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">Joyas <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">Musicales</span></h2>
          <p className="text-slate-300 max-w-2xl mx-auto">Explora nuestro inventario curado. Piezas únicas y restauradas listas para sonar en tu tornamesa.</p>
        </div>

        {/* BUSCADOR NEÓN */}
        <div className="relative mb-16 mx-auto w-full max-w-4xl bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-[2rem] p-4 md:p-5 flex flex-col md:flex-row items-center gap-6 shadow-[0_0_40px_rgba(168,85,247,0.1)]">
          <div className="absolute top-0 left-8 right-8 h-[3px] bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 rounded-b-full shadow-[0_0_15px_rgba(168,85,247,0.8)]"></div>

          <div className="flex items-center gap-4 pl-2 md:pr-6 md:border-r border-slate-700/50 shrink-0 w-full md:w-auto justify-center md:justify-start">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-fuchsia-400 shadow-[inset_0_0_15px_rgba(168,85,247,0.2)]">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" /></svg>
            </div>
            <span className="text-fuchsia-400 font-black tracking-[0.2em] text-sm md:text-base uppercase">Filtros</span>
          </div>

          <div className="flex-1 flex flex-col sm:flex-row gap-4 w-full">
            <div className="relative flex-1 bg-slate-950/50 border border-purple-500/20 rounded-2xl p-3 flex items-center gap-4 hover:border-purple-500/50 transition-colors group shadow-inner">
              <div className="w-10 h-10 rounded-xl bg-purple-900/40 flex items-center justify-center text-purple-400 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 19.5V3.75l10.5 3v10.5M9 19.5A2.25 2.25 0 0011.25 21A2.25 2.25 0 0013.5 18.75V15m-4.5 4.5A2.25 2.25 0 016.75 21A2.25 2.25 0 014.5 18.75V15m4.5 4.5V15M19.5 18.75A2.25 2.25 0 0021.75 16.5A2.25 2.25 0 0019.5 14.25v-2.25m-4.5 4.5A2.25 2.25 0 0112.75 18.75A2.25 2.25 0 0110.5 16.5v-2.25m4.5 4.5V14.25" /></svg>
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest mb-0.5">Género</span>
                <select onChange={(e) => modificar_filtro_genero(e.target.value)} className="bg-transparent text-white font-bold text-sm outline-none appearance-none cursor-pointer w-full">
                  <option value="Todos" className="bg-slate-900 text-white py-2">Todos</option>
                  <option value="Metal" className="bg-slate-900 text-white py-2">Metal</option>
                  <option value="Rock Clásico" className="bg-slate-900 text-white py-2">Rock Clásico</option>
                  <option value="Rock en Español" className="bg-slate-900 text-white py-2">Rock en Español</option>
                  <option value="Instrumentos" className="bg-slate-900 text-white py-2">Instrumentos</option>
                  <option value="Equipo" className="bg-slate-900 text-white py-2">Equipo de Audio</option>
                  <option value="Hip-Hop" className="bg-slate-900 text-white py-2">Hip-Hop</option>
                </select>
              </div>
              <svg className="w-4 h-4 text-purple-400/50 absolute right-4 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>

            <div className="relative flex-1 bg-slate-950/50 border border-slate-700/50 rounded-2xl p-3 flex items-center gap-4 hover:border-indigo-500/50 focus-within:border-indigo-500/50 transition-colors group shadow-inner">
              <div className="w-10 h-10 rounded-xl bg-indigo-900/30 flex items-center justify-center text-indigo-400 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>
              </div>
              <div className="flex flex-col flex-1 w-full">
                <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-0.5">Artista / Marca</span>
                <input 
                  type="text" 
                  placeholder="Escribe para buscar..." 
                  onChange={(e) => modificar_filtro_artista(e.target.value)} 
                  className="bg-transparent text-white font-bold text-sm outline-none w-full placeholder-slate-500" 
                  autoComplete="off"
                />
              </div>
            </div>
          </div>
        </div>

        {/* CONTENEDOR CON FLECHAS LATERALES Y GRID DE 2 FILAS */}
        <div className="relative group w-full">
          
          {/* FLECHA IZQUIERDA (Estilo oscuro con borde) */}
          <button 
            onClick={() => desplazar('izquierda')} 
            className="absolute -left-5 md:-left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-slate-900 border-2 border-purple-600 rounded-full flex items-center justify-center text-white hover:bg-purple-600 hover:scale-110 transition-all opacity-0 group-hover:opacity-100 hidden md:flex shadow-xl"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
          </button>

          {/* GRID DE PRODUCTOS (Modificado a 2 filas horizontales) */}
          <div 
            ref={scrollRef}
            // grid-rows-1 en celulares, grid-rows-2 en tablets/PCs
            className="grid grid-rows-1 md:grid-rows-2 grid-flow-col gap-6 md:gap-8 pb-10 overflow-x-auto snap-x snap-mandatory hide-scrollbar scroll-smooth" 
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <AnimatePresence>
              {productos_filtrados.length === 0 ? (
                  <div className="w-full text-center py-20 text-slate-500 bg-slate-900/50 rounded-2xl border border-dashed border-slate-700 col-span-full"> No se encontraron productos que coincidan.</div>
              ) : (
                  productos_filtrados.map(producto => (
                  <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} whileHover={{ y: -5 }}
                      key={producto.id}
                      onClick={() => setProductoSeleccionado(producto)}
                      // Aseguramos un ancho fijo (w-[320px]) para que no se deformen en el Grid
                      className="snap-start w-[300px] md:w-[320px] bg-slate-900/90 backdrop-blur-sm rounded-2xl border border-slate-800 overflow-hidden hover:border-purple-500/50 shadow-xl hover:shadow-purple-900/30 flex flex-col cursor-pointer transition-all duration-300 h-full"
                  >
                      <div className="relative h-48 bg-slate-950 overflow-hidden shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10 opacity-60"></div>
                      <img src={producto.imagen} alt={producto.nombre} className="w-full h-full object-cover opacity-80 hover:opacity-100 hover:scale-110 transition-transform duration-700" />
                      
                      <div className="absolute top-3 left-3 z-20">
                          <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-slate-950/80 text-purple-300 rounded-full border border-purple-500/30 backdrop-blur-sm">{producto.genero}</span>
                      </div>
                      <div className="absolute top-3 right-3 z-20">
                          {producto.stock > 0 ? (
                          <span className={`px-2.5 py-1 text-xs font-bold rounded-md flex items-center gap-1.5 ${producto.stock <= 2 ? 'bg-orange-500/20 text-orange-400 border border-orange-500/50' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50'}`}>
                              <div className={`w-1.5 h-1.5 rounded-full ${producto.stock <= 2 ? 'bg-orange-400' : 'bg-emerald-400'} animate-pulse`}></div>
                              {producto.stock} u.
                          </span>
                          ) : (
                          <span className="px-2.5 py-1 text-xs font-bold rounded-md bg-red-500/20 text-red-400 border border-red-500/50">Agotado</span>
                          )}
                      </div>
                      </div>

                      <div className="p-6 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-1.5">
                          <p className="text-xs text-purple-400 font-medium tracking-wide uppercase">{producto.artista}</p>
                          <div className="flex text-yellow-500 text-xs">
                          {'★'.repeat(producto.rating || 5)}{'☆'.repeat(5-(producto.rating || 5))}
                          </div>
                      </div>
                      
                      <h3 className="text-lg font-bold text-white mb-5 line-clamp-2 leading-tight hover:text-purple-300 transition-colors">{producto.nombre}</h3>
                      <div className="mt-auto flex items-end justify-between gap-4">
                          <div>
                          <p className="text-[10px] text-slate-500 mb-0.5 uppercase tracking-widest">Precio</p>
                          <h2 className="text-2xl font-black text-white">${producto.precio.toLocaleString('es-MX')} <span className="text-xs font-normal text-slate-500">MXN</span></h2>
                          </div>
                          
                          <div className="flex flex-col items-end gap-2" onClick={(e) => e.stopPropagation()}>
                          {producto.stock > 0 && (
                              <div className="flex items-center bg-slate-800 rounded-lg border border-slate-700 p-0.5">
                              <button onClick={() => manejarCantidad(producto.id, -1, producto.stock)} className="px-2.5 py-1 text-slate-500 hover:text-white transition-colors">-</button>
                              <span className="text-sm font-bold w-6 text-center text-white">{cantidadesAgregar[producto.id] || 1}</span>
                              <button onClick={() => manejarCantidad(producto.id, 1, producto.stock)} className="px-2.5 py-1 text-slate-500 hover:text-white transition-colors">+</button>
                              </div>
                          )}
                          <button 
                              onClick={() => {
                              agregarAlCarrito(producto, cantidadesAgregar[producto.id] || 1);
                              setCantidadesAgregar({...cantidadesAgregar, [producto.id]: 1});
                              }}
                              disabled={producto.stock === 0}
                              className={`p-3 rounded-xl transition-all w-full flex justify-center ${producto.stock > 0 ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg hover:scale-105 active:scale-95' : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
                          >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                          </button>
                          </div>
                      </div>
                      </div>
                  </motion.div>
                  ))
              )}
            </AnimatePresence>
          </div>

          {/* FLECHA DERECHA (Estilo solido brillante) */}
          <button 
            onClick={() => desplazar('derecha')} 
            className="absolute -right-5 md:-right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-fuchsia-600 rounded-full flex items-center justify-center text-white hover:bg-fuchsia-500 hover:scale-110 transition-all opacity-0 group-hover:opacity-100 hidden md:flex shadow-[0_0_20px_rgba(217,70,239,0.5)]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
          </button>
        </div>

      </div>
    </section>
  );
}