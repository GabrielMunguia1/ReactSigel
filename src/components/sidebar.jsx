import { Link, useNavigate } from 'react-router-dom';
import { cerrarSesion, tienePermiso } from '../utils/auth';

function Sidebar() {
  const navigate = useNavigate();

  const salir = () => {
    cerrarSesion();
    navigate('/');
  };

  return (
    <div style={{
      width: '220px',
      minHeight: '100vh',
      background: '#f2f2f2',
      padding: '20px'
    }}>
      <h3>Menú</h3>

      {tienePermiso('finanzas.view') && (
        <p><Link to="/finanzas">Finanzas</Link></p>
      )}

      {tienePermiso('secretaria.view') && (
        <p><Link to="/secretaria">Secretaría</Link></p>
      )}

      {tienePermiso('asistencias.view') && (
        <p><Link to="/asistencias">Asistencias</Link></p>
      )}

      {tienePermiso('limosnero.view') && (
        <p><Link to="/limosnero">Limosnero</Link></p>
      )}

      {tienePermiso('hospitalario.view') && (
        <p><Link to="/hospitalario">Hospitalario</Link></p>
      )}

      {tienePermiso('tesoreria.view') && (
        <p><Link to="/tesoreria">Tesorería</Link></p>
      )}

      {tienePermiso('miembros.manage') && (
        <p><Link to="/miembros">Miembros</Link></p>
      )}

      <button onClick={salir}>Cerrar sesión</button>
    </div>
  );
}

export default Sidebar;