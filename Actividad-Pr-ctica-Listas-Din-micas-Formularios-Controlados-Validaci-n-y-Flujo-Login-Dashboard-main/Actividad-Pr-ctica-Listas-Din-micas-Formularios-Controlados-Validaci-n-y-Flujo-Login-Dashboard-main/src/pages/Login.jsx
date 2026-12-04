import { useState } from 'react';
import { useNavigate, Link } from 'react-router';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Verificar que ningún campo esté vacío
    if (email.trim() === '' || password.trim() === '') {
      setError('Todos los campos son obligatorios.');
      return;
    }

    // 2. Verificar que el correo incluya el símbolo @
    if (!email.includes('@')) {
      setError(
        'Por favor, ingresa un correo electrónico válido (debe incluir @).'
      );
      return;
    }

    // 3. Comparar contra credenciales estáticas de demostración
    if (email === 'admin@cbtis.mx' && password === '1234') {
      setError('');
      navigate('/dashboard');
    } else {
      setError('Credenciales incorrectas. Intenta con admin@cbtis.mx y 1234.');
    }
  };

  return (
    <div
      style={{
        maxWidth: '400px',
        margin: '50px auto',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h2 style={{ textAlign: 'center' }}>Iniciar Sesión</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label
            htmlFor="email"
            style={{ display: 'block', marginBottom: '5px' }}
          >
            Correo Electrónico:
          </label>
          <input
            id="email"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@cbtis.mx"
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label
            htmlFor="password"
            style={{ display: 'block', marginBottom: '5px' }}
          >
            Contraseña:
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••"
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>

        {/* Renderizado condicional del mensaje de error */}
        {error && (
          <p
            style={{
              color: '#d9534f',
              backgroundColor: '#f2dede',
              padding: '10px',
              borderRadius: '4px',
              fontSize: '14px',
            }}
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          Entrar
        </button>
      </form>

      <div style={{ marginTop: '15px', textAlign: 'center' }}>
        <Link
          to="/"
          style={{ textDecoration: 'none', color: '#555', fontSize: '14px' }}
        >
          ← Volver al inicio
        </Link>
      </div>
    </div>
  );
}

export default Login;
