
import { Link } from 'react-router';
import styles from './TarjetaReceta.module.css';

export default function TarjetaReceta({ receta }) {
  return (
    <Link
      to={`/receta/${encodeURIComponent(receta.id)}`}
      className={styles.tarjeta}
    >
      {receta.imagen ? (
        <img
          src={receta.imagen}
          alt={`Imagen de ${receta.nombre}`}
          className={styles.imagen}
          loading="lazy"
        />
      ) : (
        <div className={styles.portada} aria-hidden="true">
          🍽️
        </div>
      )}

      <div className={styles.cuerpo}>
        <h3>{receta.nombre}</h3>
        <span className={styles.meta}>Ver receta</span>
      </div>
    </Link>
  );
}
