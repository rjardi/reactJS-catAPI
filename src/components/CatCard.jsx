import { useState } from 'react'
import './CatCard.css'

function CatCard({ gato, esFavorito, onToggleFavorito }) {
  const [modalAbierto, setModalAbierto] = useState(false)
  const [imgError, setImgError] = useState(false)

  const raza = gato.breeds && gato.breeds.length > 0 ? gato.breeds[0] : null

  return (
    <>
      <div className="cat-card">
        {imgError ? (
          <div className="img-error">Imagen no disponible</div>
        ) : (
          <img
            src={gato.url}
            alt="foto de gato"
            onError={() => setImgError(true)}
          />
        )}

        <div className="card-botones">
          <button
            className={`btn-fav ${esFavorito ? 'es-fav' : ''}`}
            onClick={() => onToggleFavorito(gato)}
            title={esFavorito ? 'Quitar de favoritos' : 'Añadir a favoritos'}
          >
            {esFavorito ? '❤️' : '🤍'}
          </button>

          {raza && (
            <button
              className="btn-info"
              onClick={() => setModalAbierto(true)}
              title="Ver info de la raza"
            >
              ℹ️
            </button>
          )}
        </div>
      </div>

      {modalAbierto && raza && (
        <div className="modal-overlay" onClick={() => setModalAbierto(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button
              className="modal-cerrar"
              onClick={() => setModalAbierto(false)}
            >
              ✕
            </button>
            <h2>{raza.name}</h2>
            <img src={gato.url} alt={raza.name} />
            {raza.origin && (
              <p><strong>Origen:</strong> {raza.origin}</p>
            )}
            {raza.temperament && (
              <p><strong>Temperamento:</strong> {raza.temperament}</p>
            )}
            {raza.description && (
              <p><strong>Descripcion:</strong> {raza.description}</p>
            )}
            {raza.life_span && (
              <p><strong>Esperanza de vida:</strong> {raza.life_span} años</p>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default CatCard
