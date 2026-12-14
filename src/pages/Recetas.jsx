import useRecetas from '../hooks/useRecetas.js';
import styles from './Recetas.module.css';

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
    <section className={styles.pagina}>
      <h2>Recetas</h2>

      <BuscadorRecetas
        valor={busqueda}
        onCambio={setBusqueda}
      />

      {!hayBusqueda && (
        <p className={styles.ayuda}>
          Escribe un ingrediente para buscar recetas.
        </p>
      )}

      {hayBusqueda && cargando && (
        <p role="status">
          Cargando · Consultando recetas...
        </p>
      )}

      {hayBusqueda && error && (
        <div className={styles.estado} role="alert">
          <h3>Error</h3>

          <p>No se han podido cargar las recetas.</p>

          <button
            type="button"
            className={styles.boton}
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
          <div className={styles.estado}>
            <h3>Sin resultados</h3>
            <p>No encontramos recetas con ese ingrediente.</p>
          </div>
        )}

      {hayBusqueda &&
        !cargando &&
        !error &&
        recetas.length > 0 && (
          <section className={styles.resultados}>
            <h3>Resultados</h3>

            <ListaRecetas recetas={recetas} />
          </section>
        )}
    </section>
  );
}
