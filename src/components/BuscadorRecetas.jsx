
import { useRef } from 'react';

export default function BuscadorRecetas({ valor, onCambio }) {
  const referenciaInput = useRef(null);

  function limpiarBusqueda() {
    onCambio('');
    referenciaInput.current?.focus();
  }

  return (
    <div className="field">
      <label htmlFor="buscar-receta">
        Buscar recetas por ingrediente
      </label>

      <div className="buscador-recetas">
        <input
          ref={referenciaInput}
          id="buscar-receta"
          type="search"
          className="buscador"
          placeholder="Ej. chicken, egg, tomato"
          value={valor}
          onChange={(evento) => onCambio(evento.target.value)}
        />

        {valor && (
          <button
            type="button"
            className="btn btn-secundario"
            onClick={limpiarBusqueda}
          >
            Borrar
          </button>
        )}
      </div>
    </div>
  );
}
