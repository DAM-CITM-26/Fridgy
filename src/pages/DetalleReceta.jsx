import { useContext } from 'react';
import NeveraContext from '../context/NeveraContext.js';
import styles from './DetalleReceta.module.css';

import { Link, useParams } from 'react-router';

import useReceta from '../hooks/useReceta.js';
import { compararIngredientes } from '../utils/recetas.js';

export default function DetalleReceta() {
  const { productos } = useContext(NeveraContext);

  const { id } = useParams();

  const {
    receta,
    cargando,
    error,
    noEncontrada,
    reintentar
  } = useReceta(id);

  if (cargando) {
    return <p>Cargando receta...</p>;
  }

  if (error) {
    return (
      <section className={styles.seccion}>
        <h2>Error al cargar la receta</h2>
        <p>{error}</p>
        <button
          className={styles.boton}
          type="button"
          onClick={reintentar}
        >
          Reintentar
        </button>
      </section>
    );
  }

  if (noEncontrada) {
    return (
      <section className={styles.seccion}>
        <h2>Receta no encontrada</h2>
        <p>No existe ninguna receta con este identificador.</p>
        <Link to="/recetas">Volver a recetas</Link>
      </section>
    );
  }

  if (!receta) {
    return null;
  }

  const ingredientes = compararIngredientes(
    receta.ingredientes,
    productos
  );

  return (
    <article className={styles.detalle}>

      <Link to="/recetas" className={styles.btnrct}>
        ← Volver a recetas
      </Link>

      <h2>{receta.nombre}</h2>

      {receta.imagen && (
        <img
          src={receta.imagen}
          alt={receta.nombre}
          className={styles.imagen}
          fetchPriority="high"
          decoding="async"
        />
      )}

      <section className={styles.seccion}>
        <h3>Ingredientes</h3>

        <ul className={styles.lista}>
          {ingredientes.map((ingrediente, index) => (
            <li
              className={styles.ingrediente}
              key={`${ingrediente.nombre}-${index}`}
            >
              <div className={styles.contenido}>
                <strong>{ingrediente.nombre}</strong>

                {ingrediente.cantidad && (
                  <p className={styles.cantidad}>
                    {ingrediente.cantidad}
                  </p>
                )}
              </div>

              <span
                className={`${styles.etiqueta} ${
                  ingrediente.disponible
                    ? styles.disponible
                    : styles.noIdentificado
                }`}
              >
                {ingrediente.disponible
                  ? 'Identificado en mi nevera'
                  : 'No identificado'}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.seccion}>
        <h3>Preparación</h3>

        <p className={styles.instrucciones}>
          {receta.instrucciones ||
            'Instrucciones no disponibles.'}
        </p>
      </section>

    </article>
  );
}
