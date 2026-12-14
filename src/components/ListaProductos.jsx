import styles from './ListaProductos.module.css';
import Vacio from './Vacio.jsx';
import FilaProducto from './FilaProducto.jsx';

export default function ListaProductos({
    productos,
    hoy,
    onEliminar
  }) {

  if (productos.length === 0) {
    return (
      <Vacio
        icono="🧊"
        texto="Tu nevera está vacía. Añade tu primer producto."
      />
    );
  }

  return (
    <ul className={styles.lista}>
      {productos.map((producto) => (
        <FilaProducto
          key={producto.id}
          producto={producto}
          hoy={hoy}
          onEliminar={onEliminar}
        />
      ))}
    </ul>
  );
}
