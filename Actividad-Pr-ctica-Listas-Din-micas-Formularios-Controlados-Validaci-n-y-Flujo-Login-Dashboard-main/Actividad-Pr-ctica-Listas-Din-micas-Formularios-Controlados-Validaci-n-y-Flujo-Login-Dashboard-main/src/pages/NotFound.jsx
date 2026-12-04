import { Link } from 'react-router';

function NotFound() {
  return (
    <div
      style={{
        textAlign: 'center',
        marginTop: '100px',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <h1 style={{ fontSize: '72px', color: '#dc3545', marginBottom: '10px' }}>
        404
      </h1>
      <h2>Página no encontrada</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>
        Lo sentimos, la página que buscas no existe.
      </p>
      <Link
        to="/"
        style={{
          textDecoration: 'none',
          background: '#007bff',
          color: 'white',
          padding: '10px 20px',
          borderRadius: '4px',
        }}
      >
        Volver a la Landing Page
      </Link>
    </div>
  );
}

export default NotFound;
