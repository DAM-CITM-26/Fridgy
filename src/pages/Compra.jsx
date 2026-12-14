import { useContext } from 'react';

import NeveraContext from '../context/NeveraContext.js';

import FormularioCompra from '../components/FormularioCompra.jsx';
import FilaCompra from '../components/FilaCompra.jsx';

import { separarArticulosCompra } from '../utils/compra.js';

import styles from './Compra.module.css';


export default function Compra() {
  const {
    listaCompra,
    agregarArticuloCompra,
    cambiarComprado,
    eliminarArticuloCompra
  } = useContext(NeveraContext);


  const {
    pendientes,
    comprados
  } = separarArticulosCompra(listaCompra);


  return (
    <section className={styles.pagina}>
      <h2>Lista de la compra</h2>

      <p className={styles.descripcion}>
        Añade los productos que necesitas comprar.
      </p>


      <FormularioCompra
        onAgregar={agregarArticuloCompra}
      />


      <section className={styles.grupo}>
        <h3>
          Pendientes ({pendientes.length})
        </h3>

        {pendientes.length === 0 ? (
          <p className={styles.vacio}>
            No tienes productos pendientes.
          </p>
        ) : (
          <ul className={styles.lista}>
            {pendientes.map((articulo) => (
              <FilaCompra
                key={articulo.id}
                articulo={articulo}
                onCambiar={cambiarComprado}
                onEliminar={eliminarArticuloCompra}
              />
            ))}
          </ul>
        )}
      </section>


      {comprados.length > 0 && (
        <section className={styles.grupo}>
          <h3>
            Comprados ({comprados.length})
          </h3>

          <ul className={styles.lista}>
            {comprados.map((articulo) => (
              <FilaCompra
                key={articulo.id}
                articulo={articulo}
                onCambiar={cambiarComprado}
                onEliminar={eliminarArticuloCompra}
              />
            ))}
          </ul>
        </section>
      )}

    </section>
  );
}