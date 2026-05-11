// src/utilidades/datosIniciales.js

export const productos_iniciales = [
  { id: 1, nombre: "Vinilo Iron Maiden - Piece of Mind", genero: "Metal", artista: "Iron Maiden", precio: 650, stock: 3, imagen: "https://images.unsplash.com/photo-1538688423619-a81d3f23454b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 5, descripcion: "Edición especial en vinilo de 180 gramos. Remasterizado desde las cintas analógicas originales para una fidelidad de audio inigualable en tu tocadiscos." },
  { id: 2, nombre: "Guitarra Squier Stratocaster", genero: "Instrumentos", artista: "Fender", precio: 3500, stock: 1, imagen: "https://images.unsplash.com/photo-1516924962500-2b4b3b99ea02?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 4, descripcion: "Excelente guitarra eléctrica clásica. Cuenta con un mástil de arce sumamente cómodo y sus icónicas 3 pastillas single-coil para ese tono brillante característico." },
  { id: 3, nombre: "CD Elefante - Lo que andábamos buscando", genero: "Rock en Español", artista: "Elefante", precio: 200, stock: 15, imagen: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 4, descripcion: "Álbum icónico del rock y pop en español. El disco se encuentra en perfecto estado e incluye el booklet original con las letras de todas las canciones." },
  { id: 4, nombre: "Mezcladora Vintage 4 Canales", genero: "Equipo", artista: "Pioneer", precio: 4200, stock: 0, imagen: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 5, descripcion: "Mezcladora analógica restaurada a su gloria original. Sus preamplificadores brindan un tono sumamente cálido, ideal para puristas y sets de vinilo en vivo." },
  { id: 5, nombre: "Microfono Condensador Shure", genero: "Equipo", artista: "Shure", precio: 2800, stock: 5, imagen: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 5, descripcion: "Micrófono de condensador de alta sensibilidad. El equipo definitivo y estándar de la industria para grabaciones vocales cristalinas, instrumentos y podcasts." },
  { id: 6, nombre: "Vinilo Pink Floyd - Dark Side", genero: "Rock Clásico", artista: "Pink Floyd", precio: 950, stock: 2, imagen: "https://images.unsplash.com/photo-1603048297172-c92544798d5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", rating: 5, descripcion: "Una obra maestra atemporal. Prensado europeo especial que incluye una portada gatefold premium y réplicas de los pósters originales que venían en el lanzamiento." },
];

export const resenas_iniciales = [
  { id: 1, usuario: "@Rockero99", rol: "Coleccionista", texto: "¡Conseguí un vinilo original de Black Sabbath aquí, suena increíble y llegó impecable!", fecha: "Hace 2 días", rating: 5 },
  { id: 2, usuario: "@AudioPro_MX", rol: "Productor", texto: "La mezcladora Pioneer que restauraron está al 100%. Excelente servicio para equipo vintage.", fecha: "Hace 1 semana", rating: 5 },
];

export const eventos_iniciales = [
  { id: 1, titulo: "Tributo a Pink Floyd", fecha: "15 de Junio, 2026", lugar: "Foro Indie Rocks", tipo: "Toquín", descripcion: "Noche de psicodelia y visuales increíbles. Cover $150.", imagen: "https://images.unsplash.com/photo-1470229722913-7c090be5f524?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", usuario: "@LunaIndie" },
  { id: 2, titulo: "Bazar de Vinilos Vol. 4", fecha: "20 de Junio, 2026", lugar: "Parque México", tipo: "Bazar", descripcion: "Intercambio y venta de joyas analógicas, equipo usado y convivencia. Entrada libre.", imagen: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", usuario: "@AudioPro_MX" }
];