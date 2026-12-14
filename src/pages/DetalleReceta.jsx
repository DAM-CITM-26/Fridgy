import { useContext } from 'react';
import NeveraContext from '../context/NeveraContext.js';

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
      <section className="seccion stack">
        <h2>Error al cargar la receta</h2>
        <p>{error}</p>
        <button
          className="btn"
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
      <section className="seccion stack">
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
    <article className="stack">

      <Link to="/recetas" className="btn">
        ← Volver a recetas
      </Link>

      <h2>{receta.nombre}</h2>

      {receta.imagen && (
        <img
          src={receta.imagen}
          alt={`Imagen de ${receta.nombre}`}
          className="imagen-receta"
        />
      )}

      <section className="seccion stack">
        <h3>Ingredientes</h3>

        <ul className="list">
          {ingredientes.map((ingrediente, index) => (
            <li
              className="ingrediente-receta"
              key={`${ingrediente.nombre}-${index}`}
            >
              <div className="crece">
                <strong>{ingrediente.nombre}</strong>

                {ingrediente.cantidad && (
                  <p className="card-meta">
                    {ingrediente.cantidad}
                  </p>
                )}
              </div>

              <span
                className={
                  ingrediente.disponible
                    ? 'tag ingrediente-disponible'
                    : 'tag ingrediente-no-identificado'
                }
              >
                {ingrediente.disponible
                  ? 'Identificado en mi nevera'
                  : 'No identificado'}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="seccion stack">
        <h3>Preparación</h3>

        <p className="instrucciones-receta">
          {receta.instrucciones ||
            'Instrucciones no disponibles.'}
        </p>
      </section>

    </article>
  );
}
