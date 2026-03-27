import { useState, useEffect } from 'react'
import './Filtros.css'

function Filtros({ onFiltrar }) {
  const [razas, setRazas] = useState([])
  const [razaSeleccionada, setRazaSeleccionada] = useState('')
  const [tipoSeleccionado, setTipoSeleccionado] = useState('')

  useEffect(() => {
    fetch('https://api.thecatapi.com/v1/breeds')
      .then(res => res.json())
      .then(data => setRazas(data))
      .catch(err => console.error('Error al cargar razas:', err))
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    onFiltrar({ raza: razaSeleccionada, tipo: tipoSeleccionado })
  }

  const handleReset = () => {
    setRazaSeleccionada('')
    setTipoSeleccionado('')
    onFiltrar({ raza: '', tipo: '' })
  }

  return (
    <form className="filtros" onSubmit={handleSubmit}>
      <select
        value={razaSeleccionada}
        onChange={e => setRazaSeleccionada(e.target.value)}
      >
        <option value="">Todas las razas</option>
        {razas.map(raza => (
          <option key={raza.id} value={raza.id}>
            {raza.name}
          </option>
        ))}
      </select>

      <select
        value={tipoSeleccionado}
        onChange={e => setTipoSeleccionado(e.target.value)}
      >
        <option value="">Todos los tipos</option>
        <option value="jpg,png">Solo fotos</option>
        <option value="gif">Solo GIFs</option>
      </select>

      <button type="submit">Filtrar</button>
      <button type="button" onClick={handleReset}>Limpiar</button>
    </form>
  )
}

export default Filtros
