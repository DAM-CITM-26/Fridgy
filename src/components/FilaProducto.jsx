import EtiquetaCaducidad from './EtiquetaCaducidad.jsx';
import { fechaCorta, diasHasta } from '../utils/logica.js';

export default function FilaProducto({
    producto,
    hoy,
    onEliminar
  }) {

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
        onClick={() => onEliminar(producto.id)}
        aria-label={`Eliminar ${nombre} de la nevera`}
      >
        <span aria-hidden="true">🗑️</span>
      </button>
    </li>
  );
}