import { Link } from 'react-router';

import styles from './NoEncontrado.module.css';

export default function NoEncontrado() {
  return (
    <section className={styles.pagina}>
      <h2>Página no encontrada</h2>

      <p>
        La página que buscas no existe.
      </p>

      <Link
        to="/"
        className={styles.boton}
      >
        Volver a Mi nevera
      </Link>
    </section>
  );
}
