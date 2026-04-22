import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Finanzas from './pages/Finanzas';
import Secretaria from './pages/Secretaria';
import Asistencias from './pages/Asistencias';

import PrivateRoute from './components/PrivateRoute';
import PermissionRoute from './components/PermissionRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        <Route
          path="/finanzas"
          element={
            <PrivateRoute>
              <PermissionRoute permiso="finanzas.view">
                <Finanzas />
              </PermissionRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/secretaria"
          element={
            <PrivateRoute>
              <PermissionRoute permiso="secretaria.view">
                <Secretaria />
              </PermissionRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/asistencias"
          element={
            <PrivateRoute>
              <PermissionRoute permiso="asistencias.view">
                <Asistencias />
              </PermissionRoute>
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;