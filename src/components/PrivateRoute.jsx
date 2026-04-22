import { Navigate } from 'react-router-dom';
import { obtenerToken } from '../utils/auth';

function PrivateRoute({ children }) {
  const token = obtenerToken();

  if (!token) {
    return <Navigate to="/" />;
  }

  return children;
}

export default PrivateRoute;