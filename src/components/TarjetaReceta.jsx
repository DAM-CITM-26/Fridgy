
import { Link } from 'react-router';

export default function TarjetaReceta({ receta }) {
  return (
    <Link
      to={`/receta/${encodeURIComponent(receta.id)}`}
      className="card"
    >
      {receta.imagen ? (
        <img
          src={receta.imagen}
          alt={`Imagen de ${receta.nombre}`}
          className="imagen-tarjeta-receta"
          loading="lazy"
        />
      ) : (
        <div className="portada" aria-hidden="true">
          🍽️
        </div>
      )}

      <div className="card-cuerpo">
        <h3>{receta.nombre}</h3>
        <span className="card-meta">Ver receta</span>
      </div>
    </Link>
  );
}
