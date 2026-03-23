import { useState, useEffect } from 'react'
import Galeria from './components/Galeria'
import Favoritos from './components/Favoritos'
import Filtros from './components/Filtros'
import './App.css'

const API_URL = 'https://api.thecatapi.com/v1/images/search'
const LIMIT = 9

function App() {
  const [gatos, setGatos] = useState([])
  const [favoritos, setFavoritos] = useState([])
  const [pagina, setPagina] = useState(0)
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)
  const [vista, setVista] = useState('galeria')
  const [filtros, setFiltros] = useState({ raza: '', tipo: '' })

  // cargar favoritos del localStorage al montar
  useEffect(() => {
    const favGuardados = localStorage.getItem('favoritos')
    if (favGuardados) {
      setFavoritos(JSON.parse(favGuardados))
    }
  }, [])

  // cuando cambian los filtros recargo desde pagina 0
  useEffect(() => {
    cargarGatos(0, filtros)
  }, [filtros])

  const cargarGatos = async (paginaActual, filtrosActuales) => {
    setCargando(true)
    setError(null)

    try {
      let url = `${API_URL}?limit=${LIMIT}&page=${paginaActual}&has_breeds=1`
      if (filtrosActuales.raza) url += `&breed_ids=${filtrosActuales.raza}`
      if (filtrosActuales.tipo) url += `&mime_types=${filtrosActuales.tipo}`

      const res = await fetch(url)
      if (!res.ok) throw new Error('Error al conectar con la API')

      const data = await res.json()

      if (paginaActual === 0) {
        setGatos(data)
      } else {
        setGatos(prev => [...prev, ...data])
      }
      setPagina(paginaActual)
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  const verMas = () => {
    cargarGatos(pagina + 1, filtros)
  }

  const toggleFavorito = (gato) => {
    setFavoritos(prev => {
      const yaEsFav = prev.find(f => f.id === gato.id)
      let nuevos
      if (yaEsFav) {
        nuevos = prev.filter(f => f.id !== gato.id)
      } else {
        nuevos = [...prev, gato]
      }
      localStorage.setItem('favoritos', JSON.stringify(nuevos))
      return nuevos
    })
  }

  const esFavorito = (id) => favoritos.some(f => f.id === id)

  return (
    <div className="app">
      <header className="header">
        <h1>CatGallery</h1>
        <nav>
          <button
            onClick={() => setVista('galeria')}
            className={vista === 'galeria' ? 'activo' : ''}
          >
            Galeria
          </button>
          <button
            onClick={() => setVista('favoritos')}
            className={vista === 'favoritos' ? 'activo' : ''}
          >
            Favoritos ({favoritos.length})
          </button>
        </nav>
      </header>

      <main>
        {vista === 'galeria' ? (
          <>
            <Filtros onFiltrar={setFiltros} />

            {error && (
              <div className="error">
                Error: {error}. Comprueba tu conexion.
              </div>
            )}

            <Galeria
              gatos={gatos}
              esFavorito={esFavorito}
              onToggleFavorito={toggleFavorito}
            />

            {cargando && <p className="cargando">Cargando gatos...</p>}

            {!cargando && gatos.length > 0 && (
              <button className="btn-ver-mas" onClick={verMas}>
                Ver mas
              </button>
            )}
          </>
        ) : (
          <Favoritos favoritos={favoritos} onEliminar={toggleFavorito} />
        )}
      </main>
    </div>
  )
}

export default App
