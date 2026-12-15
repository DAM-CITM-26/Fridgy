import styles from './ListaProductos.module.css';
import Vacio from './Vacio.jsx';
import FilaProducto from './FilaProducto.jsx';
import tumbleweed from '../images/tumbleweed.png';

export default function ListaProductos({
    productos,
    hoy,
    onEliminar
  }) {

  if (productos.length === 0) {
    return (
      <Vacio
          imagen={tumbleweed}        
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
