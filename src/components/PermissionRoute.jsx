import { Navigate } from 'react-router-dom';
import { tienePermiso } from '../utils/auth';

function PermissionRoute({ children, permiso }) {
  if (!tienePermiso(permiso)) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}

export default PermissionRoute;