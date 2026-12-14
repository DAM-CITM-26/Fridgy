
import { useRef } from 'react';
import styles from './BuscadorRecetas.module.css';

export default function BuscadorRecetas({ valor, onCambio }) {
  const referenciaInput = useRef(null);

  function limpiarBusqueda() {
    onCambio('');
    referenciaInput.current?.focus();
  }

  return (
    <div className={styles.campo}>
      <label htmlFor="buscar-receta">
        Buscar recetas por ingrediente
      </label>

      <div className={styles.fila}>
        <input
          ref={referenciaInput}
          id="buscar-receta"
          type="search"
          className={styles.entrada}
          placeholder="Ej. chicken, egg, tomato"
          value={valor}
          onChange={(evento) => onCambio(evento.target.value)}
        />

        {valor && (
          <button
            type="button"
            className={styles.botonBorrar}
            onClick={limpiarBusqueda}
          >
            Borrar
          </button>
        )}
      </div>
    </div>
  );
}
