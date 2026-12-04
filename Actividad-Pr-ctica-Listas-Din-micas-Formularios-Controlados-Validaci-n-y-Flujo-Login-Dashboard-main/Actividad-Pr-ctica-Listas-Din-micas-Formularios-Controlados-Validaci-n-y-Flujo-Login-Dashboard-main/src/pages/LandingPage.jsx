import { Link } from 'react-router';

function LandingPage() {
  // Arreglo de beneficios para renderizar con .map()
  const beneficios = [
    {
      id: 1,
      titulo: 'Gestión de Tareas Eficiente',
      descripcion:
        'Organiza tus pendientes diarios de manera rápida y sin complicaciones.',
    },
    {
      id: 2,
      titulo: 'Acceso Seguro',
      descripcion:
        'Tu información y tus tareas protegidas mediante un sistema de inicio de sesión.',
    },
    {
      id: 3,
      titulo: '100% SPA',
      descripcion:
        'Navegación instantánea y fluida sin recargas de página gracias a React Router.',
    },
  ];

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      {/* Menú Superior */}
      <nav
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #ccc',
          paddingBottom: '10px',
        }}
      >
        <h2>MiApp SPA</h2>
        <Link
          to="/login"
          style={{
            textDecoration: 'none',
            background: '#007bff',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '4px',
          }}
        >
          Iniciar Sesión
        </Link>
      </nav>

      {/* Contenido Principal */}
      <header style={{ textAlign: 'center', margin: '40px 0' }}>
        <h1>Bienvenido a la Aplicación de Productividad</h1>
        <p>
          Optimiza tu flujo de trabajo diario de la mano de nuestra tecnología.
        </p>
      </header>

      {/* Sección de Beneficios usando .map() */}
      <section>
        <h3 style={{ textAlign: 'center' }}>Nuestros Beneficios</h3>
        <div
          style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            marginTop: '20px',
            flexWrap: 'wrap',
          }}
        >
          {beneficios.map((item) => (
            <div
              key={item.id}
              style={{
                border: '1px solid #ddd',
                padding: '20px',
                borderRadius: '8px',
                width: '250px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              }}
            >
              <h4>{item.titulo}</h4>
              <p>{item.descripcion}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
