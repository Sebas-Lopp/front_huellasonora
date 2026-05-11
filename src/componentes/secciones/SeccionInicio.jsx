// src/componentes/secciones/SeccionInicio.jsx

import React from 'react';

import { motion } from 'framer-motion';



export default function SeccionInicio() {

  return (

    <section

      id="inicio"

      // Aún más compacto: min-h-[60vh] y menos padding (pt-28 pb-16)

      className="min-h-[60vh] flex flex-col justify-center items-center text-center px-4 relative overflow-hidden pt-28 pb-16"

      style={{

        backgroundImage: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 1)), url("https://th.bing.com/th/id/R.b44f2ec7509a66808d3d463f457e890e?rik=fMhrpTGUxA0qDA&pid=ImgRaw&r=0")',

        backgroundSize: 'cover',

        backgroundPosition: 'center',

        backgroundAttachment: 'fixed'

      }}

    >

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-900/20 rounded-full blur-[100px] -z-10"></div>

      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-fuchsia-900/10 rounded-full blur-[100px] -z-10"></div>



      {/* Contenedor más angosto (max-w-3xl) para obligar a un texto compacto */}

      <motion.div

        initial={{ opacity: 0, y: 20 }}

        animate={{ opacity: 1, y: 0 }}

        transition={{ duration: 0.8, ease: "easeOut" }}

        className="relative z-10 w-full max-w-3xl mx-auto"

      >

       

        {/* Etiqueta estilo "AI Badge" */}

        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }}>

          <span className="flex items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-fuchsia-500/30 text-fuchsia-300 text-xs font-bold tracking-widest mb-5 inline-flex uppercase backdrop-blur-md shadow-[0_0_15px_rgba(217,70,239,0.15)]">

            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 animate-pulse" viewBox="0 0 24 24" fill="currentColor">

              <path d="M11.666 1.204a1.5 1.5 0 012.668 0l2.34 4.743 5.234.76a1.5 1.5 0 01.831 2.56l-3.788 3.692.894 5.213a1.5 1.5 0 01-2.176 1.581l-4.68-2.46-4.68 2.46a1.5 1.5 0 01-2.176-1.581l.894-5.213-3.788-3.692a1.5 1.5 0 01.831-2.56l5.234-.76 2.34-4.743z" />

            </svg>

            E-COMMERCE PARA MELOMANOS

          </span>

        </motion.div>

       

        {/* Textos reducidos en tamaño (text-4xl md:text-5xl) e interlineado (leading-none) */}

        <h1 className="text-4xl md:text-5xl font-black text-slate-100 mb-4 leading-none tracking-tight">

          El sonido <br className="hidden md:block" />

         

          {/* Animación fluida de gradiente estilo IA de Framer Motion */}

          <motion.span

            animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}

            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}

            className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-300 to-purple-400"

            style={{ backgroundSize: '200% auto' }}

          >

            nunca muere

          </motion.span>

        </h1>

       

        <p className="text-sm md:text-base text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed font-medium">

          Descubre joyas analógicas. Nuestra <strong className="text-fuchsia-400">Inteligencia Artificial</strong> analiza tus gustos para encontrar el vinilo y equipo vintage perfecto para ti.

        </p>



        {/* --- UI de IA: Barra de Prompt / Buscador --- */}

        <motion.div

          initial={{ opacity: 0, y: 15 }}

          animate={{ opacity: 1, y: 0 }}

          transition={{ delay: 0.4 }}

          className="relative max-w-lg mx-auto mb-8 group"

        >

          {/* Sombra de neón trasera */}

          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity duration-500"></div>

         

          {/* Input estilo Prompt de ChatGPT/Gemini */}

          <div className="relative bg-slate-900/90 border border-purple-500/40 rounded-full p-1.5 flex items-center backdrop-blur-xl transition-all focus-within:border-fuchsia-400">

            <input

              type="text"

              placeholder="Ej. 'Quiero un vinilo de Rock de los 80s...'"

              className="w-full bg-transparent text-white px-5 outline-none text-sm placeholder-slate-500"

            />

            <a

              href="#catalogo"

              className="bg-purple-600 hover:bg-purple-500 text-white rounded-full p-2.5 transition-colors shadow-md flex items-center justify-center shrink-0"

            >

              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">

                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />

              </svg>

            </a>

          </div>

        </motion.div>

       

        {/* Botones secundarios mucho más compactos */}

        <div className="flex flex-wrap gap-3 justify-center items-center">

          <motion.a

            href="#catalogo"

            whileHover={{ scale: 1.05 }}

            whileTap={{ scale: 0.95 }}

            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-purple-500/50 rounded-full font-semibold text-xs md:text-sm transition-all"

          >

            Ver todo el catálogo

          </motion.a>

         

          <motion.a

            href="#eventos"

            whileHover={{ scale: 1.05 }}

            whileTap={{ scale: 0.95 }}

            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 hover:border-purple-500/50 rounded-full font-semibold text-xs md:text-sm transition-all"

          >

            Cartelera Local

          </motion.a>

        </div>

      </motion.div>

    </section>

  );

}