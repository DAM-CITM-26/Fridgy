import styles from './FilaCompra.module.css';

export default function FilaCompra({
  articulo,
  onCambiar,
  onEliminar
}) {
  return (
    <li
      className={`${styles.fila} ${
        articulo.comprado ? styles.comprado : ''
      }`}
    >
      <label className={styles.descripcion}>
        <input
          type="checkbox"
          checked={articulo.comprado}
          onChange={() => onCambiar(articulo.id)}
        />

        <span className={styles.informacion}>
          <strong className={styles.nombre}>
            {articulo.nombre}
          </strong>

          <span className={styles.cantidad}>
            {articulo.cantidad} {articulo.unidad}
          </span>
        </span>
      </label>


      <button
        type="button"
        className={styles.eliminar}
        onClick={() => onEliminar(articulo.id)}
        aria-label={`Eliminar ${articulo.nombre} de la lista de la compra`}
      >
        Eliminar
      </button>
    </li>
  );
}