import {
  clasificarAvisosCaducidad,
  textoCaducidad
} from '../utils/logica.js';

import styles from './AvisoCaducidad.module.css';

export default function AvisoCaducidad({ productos, hoy }) {
  const {
    caducados,
    proximos
  } = clasificarAvisosCaducidad(productos, hoy);

  if (caducados.length === 0 && proximos.length === 0) {
    return null;
  }

  return (
    <section
      className={styles.aviso}
      aria-labelledby="titulo-avisos"
    >
      <h3 id="titulo-avisos" className={styles.titulo}>
        Avisos de caducidad
      </h3>

      {caducados.length > 0 && (
        <p className={styles.texto}>
          <strong className={styles.urgente}>
            {caducados.length === 1
              ? '1 producto caducado'
              : `${caducados.length} productos caducados`}
          </strong>
          {': '}
          {caducados.map((producto) => producto.nombre).join(', ')}.
        </p>
      )}

      {proximos.length > 0 && (
        <p className={styles.texto}>
          <strong>
            {proximos.length === 1
              ? '1 producto próximo a caducar'
              : `${proximos.length} productos próximos a caducar`}
          </strong>
          {': '}
          {proximos.map((producto) =>
            `${producto.nombre} (${textoCaducidad(producto.dias).toLowerCase()})`
          ).join(', ')}.
        </p>
      )}
    </section>
  );
}
