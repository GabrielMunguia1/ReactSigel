import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { guardarSesion } from '../utils/auth';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const login = async () => {
    try {
      setError('');

        const res = await axios.post('/api/auth/login', {
          email: email.trim(),
         password: password.trim(),
        });

      console.log('Respuesta login:', res.data);

      const token = res.data.token;
      const permissions = res.data.permissions || [];

      guardarSesion(token, permissions);

      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError('Login incorrecto');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Login</h1>

      <input
        type="text"
        placeholder="Correo"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={login}>Iniciar sesión</button>

      {error && <p>{error}</p>}
    </div>
  );
}

export default Login;