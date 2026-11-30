
import useRecetas from '../hooks/useRecetas.js';

import BuscadorRecetas from '../components/BuscadorRecetas.jsx';
import ListaRecetas from '../components/ListaRecetas.jsx';

export default function Recetas() {
  const {
    busqueda,
    setBusqueda,
    recetas,
    cargando,
    error,
    reintentar
  } = useRecetas();

  const hayBusqueda = busqueda.trim().length > 0;

  return (
    <section className="seccion stack">
      <h2>Recetas</h2>

      <BuscadorRecetas
        valor={busqueda}
        onCambio={setBusqueda}
      />

      {!hayBusqueda && (
        <p className="card-meta">
          Escribe un ingrediente para buscar recetas.
        </p>
      )}

      {hayBusqueda && cargando && (
        <p role="status">
          Cargando · Consultando recetas...
        </p>
      )}

      {hayBusqueda && error && (
        <div className="estado-recetas" role="alert">
          <h3>Error</h3>

          <p>No se han podido cargar las recetas.</p>

          <button
            type="button"
            className="btn"
            onClick={reintentar}
          >
            Reintentar
          </button>
        </div>
      )}

      {hayBusqueda &&
        !cargando &&
        !error &&
        recetas.length === 0 && (
          <div className="estado-recetas">
            <h3>Sin resultados</h3>
            <p>No encontramos recetas con ese ingrediente.</p>
          </div>
        )}

      {hayBusqueda &&
        !cargando &&
        !error &&
        recetas.length > 0 && (
          <section className="stack">
            <h3>Resultados</h3>

            <ListaRecetas recetas={recetas} />
          </section>
        )}
    </section>
  );
}
