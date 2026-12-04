import { useState } from 'react'
import { useNavigate } from 'react-router'

function Dashboard() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: 'Estudiar React Router' },
    { id: 2, texto: 'Completar la práctica del CBTIS' }
  ])
  const [nuevaTarea, setNuevaTarea] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const handleCerrarSesion = () => {
    navigate('/login')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validación para impedir tareas vacías
    if (nuevaTarea.trim() === '') {
      setError('La tarea no puede estar vacía.')
      return
    }

    setError('')

    // Creación del objeto tarea y actualización inmutable con spread (...)
    const tareaObjeto = {
      id: Date.now(),
      texto: nuevaTarea.trim()
    }

    setTareas([...tareas, tareaObjeto])
    setNuevaTarea('') // Limpiar input
  }

  const handleEliminar = (id) => {
    // Eliminar usando .filter() de manera inmutable
    const tareasFiltradas = tareas.filter((t) => t.id !== id)
    setTareas(tareasFiltradas)
  }

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      {/* Cabecera y botón de cerrar sesión */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
        <h2>Dashboard - Gestor de Tareas</h2>
        <button
          onClick={handleCerrarSesion}
          style={{ backgroundColor: '#d9534f', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}
        >
          Cerrar Sesión
        </button>
      </div>

      {/* Indicador Dinámico (KPI) */}
      <div style={{ margin: '20px 0', padding: '15px', backgroundColor: '#e9ecef', borderRadius: '6px' }}>
        <h3>Indicador KPI</h3>
        <p style={{ fontSize: '18px', margin: '5px 0' }}>
          Total de tareas registradas: <strong>{tareas.length}</strong>
        </p>
      </div>

      {/* Formulario Controlado para nueva tarea */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={nuevaTarea}
            onChange={(e) => setNuevaTarea(e.target.value)}
            placeholder="Escribe una nueva tarea..."
            style={{ flex: 1, padding: '8px', boxSizing: 'border-box' }}
          />
          <button
            type="submit"
            style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}
          >
            Agregar Tarea
          </button>
        </div>
        {error && <p style={{ color: '#d9534f', fontSize: '14px', marginTop: '5px' }}>{error}</p>}
      </form>

      {/* Lista de Tareas Dinámica */}
      <h3>Lista de Pendientes</h3>
      {tareas.length === 0 ? (
        <p style={{ color: '#777' }}>No hay tareas registradas.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tareas.map((t) => (
            <li key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #eee' }}>
              <span>{t.texto}</span>
              <button
                onClick={() => handleEliminar(t.id)}
                style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Dashboard