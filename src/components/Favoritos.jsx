import CatCard from './CatCard'
import './Galeria.css'
import './Favoritos.css'

function Favoritos({ favoritos, onEliminar }) {
  if (favoritos.length === 0) {
    return (
      <div className="sin-favoritos">
        <p>No tienes favoritos todavia</p>
        <p>Ve a la galeria y marca los que mas te gusten</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="favoritos-titulo">Mis favoritos ({favoritos.length})</h2>
      <div className="galeria">
        {favoritos.map(gato => (
          <CatCard
            key={gato.id}
            gato={gato}
            esFavorito={true}
            onToggleFavorito={onEliminar}
          />
        ))}
      </div>
    </div>
  )
}

export default Favoritos
