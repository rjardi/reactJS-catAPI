import CatCard from './CatCard'
import './Galeria.css'

function Galeria({ gatos, esFavorito, onToggleFavorito }) {
  if (gatos.length === 0) {
    return <p className="sin-resultados">No hay gatos que mostrar</p>
  }

  return (
    <div className="galeria">
      {gatos.map(gato => (
        <CatCard
          key={gato.id}
          gato={gato}
          esFavorito={esFavorito(gato.id)}
          onToggleFavorito={onToggleFavorito}
        />
      ))}
    </div>
  )
}

export default Galeria
