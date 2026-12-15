import styles from './FilaProducto.module.css';
import EtiquetaCaducidad from './EtiquetaCaducidad.jsx';
import { fechaCorta, diasHasta } from '../utils/logica.js';
import eliminar from '../images/eliminar.png';
export default function FilaProducto({
    producto,
    hoy,
    onEliminar
  }) {

  const nombre = producto?.nombre?.trim() || 'Producto sin nombre';
  const inicial = nombre[0]?.toUpperCase() || '?';

  return (
    <li className={styles.fila}>
      <span className={styles.avatar}>
        {inicial}
      </span>

      <div className={styles.contenido}>
        <h3>{nombre}</h3>

        <p className={styles.metadatos}>
          {producto.cantidad} {producto.unidad}
          {' · caduca el '}
          {fechaCorta(producto.caduca)}
        </p>
      </div>

      <EtiquetaCaducidad
        dias={diasHasta(producto.caduca, hoy)}
      />

      <button type="button" className={styles.botonEliminar} onClick={() => onEliminar(producto.id)} aria-label={`Eliminar ${nombre} de la nevera`}>
        <span aria-hidden="true"><img src={eliminar} alt="Eliminar" /></span>      
      </button>
    </li>
  );
}