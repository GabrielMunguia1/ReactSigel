export const guardarSesion = (token, permissions) => {
  localStorage.setItem('token', token);
  localStorage.setItem('permissions', JSON.stringify(permissions));
};

export const obtenerToken = () => {
  return localStorage.getItem('token');
};

export const obtenerPermisos = () => {
  const permisos = localStorage.getItem('permissions');
  return permisos ? JSON.parse(permisos) : [];
};

export const cerrarSesion = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('permissions');
};

export const tienePermiso = (permiso) => {
  const permisos = obtenerPermisos();
  return permisos.includes(permiso);
};