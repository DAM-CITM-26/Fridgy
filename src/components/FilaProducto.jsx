import EtiquetaCaducidad from './EtiquetaCaducidad.jsx';
import { fechaCorta, diasHasta } from '../utils/logica.js';

export default function FilaProducto({ producto, hoy }) {
  const nombre = producto?.nombre?.trim() || 'Producto sin nombre';
  const inicial = nombre[0]?.toUpperCase() || '?';

  return (
    <li>
      <span
        className="avatar"
        style={{ background: 'var(--color-primario)' }}
      >
        {inicial}
      </span>

      <div className="crece">
        <h3>{nombre}</h3>

        <p className="card-meta">
          {producto.cantidad} {producto.unidad}
          {' · caduca el '}
          {fechaCorta(producto.caduca)}
        </p>
      </div>

      <EtiquetaCaducidad
        dias={diasHasta(producto.caduca, hoy)}
      />

      <button
        type="button"
        className="btn-icono"
        disabled
        title="Disponible en el Sprint 3"
        aria-label={`Quitar ${nombre} (Sprint 3)`}
      >
        🗑️
      </button>
    </li>
  );
}