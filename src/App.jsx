// src/App.jsx
import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

// --- Ya no necesitamos los datos iniciales estáticos ---
// Eliminamos la importación de './utilidades/datosIniciales'

// --- Componentes Layout ---
import MenuNavegacion from './componentes/layout/MenuNavegacion';
import PieDePagina from './componentes/layout/PieDePagina';

// --- Componentes Secciones ---
import SeccionInicio from './componentes/secciones/SeccionInicio';
import SeparadorFrases from './componentes/secciones/SeparadorFrases';
import Catalogo from './componentes/secciones/Catalogo';
import CarteleraEventos from './componentes/secciones/CarteleraEventos';
import Comunidad from './componentes/secciones/Comunidad';
import Pago from './componentes/secciones/Pago';
import VistaAdministrador from './componentes/secciones/VistaAdministrador';

// --- Componentes UI (Modales y extras) ---
import ModalDetalleProductoo from './componentes/ui/ModalDetalleProductoo.jsx';
import ModalLogin from './componentes/ui/ModalLogin.jsx';
import ModalSubirProducto from './componentes/ui/ModalSubirProducto.jsx';
import ModalSubirEventoo from './componentes/ui/ModalSubirEventoo.jsx';
import PanelCarrito from './componentes/ui/PanelCarrito.jsx';
import ChatBot from './componentes/ui/ChatBot.jsx';

export default function App() {
  // Estados Globales (Ahora inician vacíos esperando a la BD)
  const [productos, setProductos] = useState([]);
  const [productosPendientes, setProductosPendientes] = useState([]);
  const [resenas, setResenas] = useState([]);
  const [eventos, setEventos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  const [usuarioActual, setUsuarioActual] = useState(null);
  
  // Estados de UI
  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [mostrarSubirProducto, setMostrarSubirProducto] = useState(false);
  const [mostrarSubirEvento, setMostrarSubirEvento] = useState(false);
  const [mostrarPanelCarrito, setMostrarPanelCarrito] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [vistaAdmin, setVistaAdmin] = useState(false);

  const URL_API = "http://localhost:8000";

  // --- NUEVO: EFECTO PARA CARGAR DATOS DESDE MYSQL ---
  useEffect(() => {
    // 1. Traer Productos Aprobados
    fetch(`${URL_API}/productos/`)
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(err => console.error("Error cargando productos:", err));

    // 2. Traer Productos Pendientes (para el Admin)
    fetch(`${URL_API}/productos/pendientes`)
      .then(res => res.json())
      .then(data => setProductosPendientes(data))
      .catch(err => console.error("Error cargando pendientes:", err));

    // 3. Traer Eventos
    fetch(`${URL_API}/eventos/`)
      .then(res => res.json())
      .then(data => setEventos(data))
      .catch(err => console.error("Error cargando eventos:", err));

    // 4. Traer Reseñas
    fetch(`${URL_API}/resenas/`)
      .then(res => res.json())
      .then(data => setResenas(data))
      .catch(err => console.error("Error cargando reseñas:", err));
  }, []); 
  // El arreglo vacío [] significa que esto solo se ejecuta 1 vez al abrir la página

  // --- Funciones Globales Actualizadas para la BD ---

  // En App.jsx
const registrarUsuarioBD = async (nuevoUsuario) => {
  try {
    const respuesta = await fetch(`${URL_API}/usuarios/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(nuevoUsuario),
    });

    if (respuesta.ok) {
      const usuarioGuardado = await respuesta.json();
      alert(`¡Bienvenido ${usuarioGuardado.nombre}! Tu registro fue exitoso.`);
      // Opcional: setUsuarioActual(usuarioGuardado); si quieres que inicie sesión automáticamente
      return true; // Para saber que fue exitoso
    } else {
      alert("Hubo un error al guardar el usuario en la base de datos.");
      return false;
    }
  } catch (error) {
    console.error("Error al registrar usuario:", error);
    return false;
  }
};
  const agregarProductoNuevo = async (nuevoProducto) => {
    const esAdmin = usuarioActual && usuarioActual.rol === 'admin';
    // Añadimos el campo 'aprobado' dependiendo de quién lo sube
    const productoParaBD = { ...nuevoProducto, aprobado: esAdmin };

    try {
      const respuesta = await fetch(`${URL_API}/productos/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productoParaBD)
      });
      const productoGuardado = await respuesta.json();

      if (esAdmin) {
        setProductos([productoGuardado, ...productos]);
        alert("¡Producto añadido al catálogo de forma inmediata y guardado en MySQL!");
      } else {
        setProductosPendientes([productoGuardado, ...productosPendientes]);
        alert("¡Tu producto ha sido enviado a revisión! Será publicado pronto.");
      }
    } catch (error) {
      alert("Hubo un error al conectar con el servidor.");
      console.error(error);
    }
  };

  const agregarEventoNuevo = async (nuevoEvento) => {
    try {
      const respuesta = await fetch(`${URL_API}/eventos/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoEvento) // Aquí ya viaja la nueva imagen
      });
      const eventoGuardado = await respuesta.json();
      
      setEventos([eventoGuardado, ...eventos]);
      alert("¡Evento guardado en MySQL!");
    } catch (error) {
      console.error("Error al crear evento:", error);
    }
  };

  const agregarAlCarrito = (producto, cantidadSeleccionada = 1) => {
    const itemExistente = carrito.find(item => item.id === producto.id);
    if (itemExistente) {
      const nuevaCantidad = itemExistente.cantidad + cantidadSeleccionada;
      if (nuevaCantidad <= producto.stock) {
        setCarrito(carrito.map(item => item.id === producto.id ? { ...item, cantidad: nuevaCantidad } : item));
        setMostrarPanelCarrito(true);
      } else {
        alert(`Solo puedes agregar hasta ${producto.stock} unidades de este producto.`);
      }
    } else {
      if (cantidadSeleccionada <= producto.stock) {
        setCarrito([...carrito, { ...producto, cantidad: cantidadSeleccionada }]);
        setMostrarPanelCarrito(true);
      } else {
         alert(`Stock insuficiente.`);
      }
    }
  };

  const agregarResenaNueva = async (nuevaResena) => {
  try {
    const respuesta = await fetch(`${URL_API}/resenas/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevaResena)
    });
    
    if (respuesta.ok) {
      const resenaGuardada = await respuesta.json();
      // Actualizamos el estado con la respuesta que viene de MySQL
      setResenas([resenaGuardada, ...resenas]);
    }
  } catch (error) {
    console.error("Error al guardar la reseña:", error);
    alert("No se pudo conectar con el servidor para guardar tu comentario.");
  }
};

  const removerDelCarrito = (id) => {
    setCarrito(carrito.filter(item => item.id !== id));
  };

  // En App.jsx, pon esto antes del return()

const aprobarProductoBD = async (productoId) => {
  try {
    console.log("Enviando solicitud para aprobar el ID:", productoId); // Para ver en la consola
    
    const respuesta = await fetch(`${URL_API}/productos/${productoId}/aprobar`, {
      method: "PUT"
    });

    if (respuesta.ok) {
      const productoYaAprobado = await respuesta.json();
      
      // Actualizamos estados
      setProductosPendientes((pendientes) => pendientes.filter(p => p.id !== productoId));
      setProductos((productos) => [productoYaAprobado, ...productos]);
      
      alert("¡Éxito! Producto aprobado y movido al catálogo.");
    } else {
      // Si el servidor responde pero con error (ej. 404 o 500)
      const errorData = await respuesta.json();
      alert(`Error del servidor: ${JSON.stringify(errorData)}`);
    }
  } catch (error) {
    // Si FastAPI está apagado o no hay conexión
    console.error("Error de conexión:", error);
    alert("Error grave: No se pudo conectar con FastAPI. Revisa tu terminal de Python.");
  }
};

  const cantidadCarrito = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const subtotal = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  const envio = subtotal > 0 ? 150 : 0;
  const totalGlobal = subtotal + envio;

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 font-sans selection:bg-purple-500/30 overflow-x-hidden">
      <style dangerouslySetInnerHTML={{__html: `html { scroll-behavior: smooth; } .hide-scrollbar::-webkit-scrollbar { display: none; } .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`}} />

      <MenuNavegacion 
        cantidadCarrito={cantidadCarrito} 
        usuarioActual={usuarioActual} 
        setMostrarLogin={setMostrarLogin} 
        setMostrarSubirProducto={setMostrarSubirProducto}
        cerrarSesion={() => { setUsuarioActual(null); setVistaAdmin(false); }}
        setMostrarPanelCarrito={setMostrarPanelCarrito}
        setVistaAdmin={setVistaAdmin}
        vistaAdmin={vistaAdmin}
      />
      
      {usuarioActual && usuarioActual.rol === 'admin' && vistaAdmin ? (
        <VistaAdministrador 
          productos={productos} 
          setProductos={setProductos} 
          productosPendientes={productosPendientes} 
          setProductosPendientes={setProductosPendientes} 
          agregarProductoDirecto={agregarProductoNuevo} // <--- AGREGA ESTA PROP
          aprobarProducto={aprobarProductoBD}
        />
      ):(
        <main>
          <SeccionInicio />
          <SeparadorFrases />
          <Catalogo productos={productos} agregarAlCarrito={agregarAlCarrito} setProductoSeleccionado={setProductoSeleccionado} />
          <CarteleraEventos eventos={eventos} usuarioActual={usuarioActual} setMostrarLogin={setMostrarLogin} setMostrarSubirEvento={setMostrarSubirEvento} />
          <Comunidad resenas={resenas} setResenas={setResenas} usuarioActual={usuarioActual} setMostrarLogin={setMostrarLogin} agregarResenaBD={agregarResenaNueva} />
          <Pago carrito={carrito} removerDelCarrito={removerDelCarrito} total={totalGlobal} />
        </main>
      )}

    

      {/* 1. Detalle del Producto */}
      <AnimatePresence>
        {productoSeleccionado && !vistaAdmin && (
          <ModalDetalleProductoo 
            key="modal-detalle"
            producto={productoSeleccionado} 
            cerrar={() => setProductoSeleccionado(null)} 
            agregarAlCarrito={agregarAlCarrito} 
          />
        )}
      </AnimatePresence>

      {/* 2. Login y Registro (Bloque único corregido) */}
      <AnimatePresence>
        {mostrarLogin && (
          <ModalLogin 
            key="modal-login" 
            cerrar={() => setMostrarLogin(false)} 
            iniciarSesion={setUsuarioActual} 
            registrarUsuario={registrarUsuarioBD} 
          />
        )}
      </AnimatePresence>

      {/* 3. Subir Producto (ESTE ERA EL QUE FALTABA) */}
      <AnimatePresence>
        {mostrarSubirProducto && (
          <ModalSubirProducto 
            key="modal-subir-prod"
            cerrar={() => setMostrarSubirProducto(false)}
            agregarProducto={agregarProductoNuevo}
          />
        )}
      </AnimatePresence>

      {/* 4. Subir Evento */}
      <AnimatePresence>
        {mostrarSubirEvento && (
          <ModalSubirEventoo 
            key="modal-subir-evento"
            cerrar={() => setMostrarSubirEvento(false)} 
            agregarEvento={agregarEventoNuevo}
            usuarioActual={usuarioActual}
          />
        )}
      </AnimatePresence>

      {/* 5. Carrito de Compras */}
      <AnimatePresence>
        {mostrarPanelCarrito && (
          <PanelCarrito 
            key="panel-carrito"
            carrito={carrito} 
            removerDelCarrito={removerDelCarrito} 
            cerrar={() => setMostrarPanelCarrito(false)} 
            total={totalGlobal} 
          />
        )}
      </AnimatePresence>

    

      {!vistaAdmin && <ChatBot />}
      {!vistaAdmin && <PieDePagina />}
    </div>
  );
}