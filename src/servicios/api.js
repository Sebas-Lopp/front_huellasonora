import axios from 'axios';

// Esta es la ruta por defecto donde corre tu FastAPI localmente
const URL_BASE = 'http://localhost:8000'; 

export const cliente_api = axios.create({
  baseURL: URL_BASE,
});

// Interceptor: Adjunta automáticamente el token de seguridad si el usuario inició sesión
cliente_api.interceptors.request.use((configuracion) => {
  const token = localStorage.getItem('token_acceso');
  if (token) {
    configuracion.headers.Authorization = `Bearer ${token}`;
  }
  return configuracion;
});

// --- FUNCIONES PARA COMUNICARSE CON FASTAPI ---

export const obtener_productos_api = () => cliente_api.get('/productos/');

export const iniciar_sesion_api = (correo, clave) => {
  // FastAPI requiere que el login se envíe como formulario codificado (OAuth2)
  const datos_formulario = new URLSearchParams();
  datos_formulario.append('username', correo);
  datos_formulario.append('password', clave);
  
  return cliente_api.post('/auth/login', datos_formulario, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  });
};

export const registrar_usuario_api = (datos) => cliente_api.post('/auth/registro', datos);

export const subir_producto_api = (datos_producto) => cliente_api.post('/productos/subir', datos_producto);

export const obtener_solicitudes_admin_api = () => cliente_api.get('/admin/solicitudes');

export const evaluar_solicitud_api = (id_producto, decision) => cliente_api.put(`/admin/solicitudes/${id_producto}/${decision}`);