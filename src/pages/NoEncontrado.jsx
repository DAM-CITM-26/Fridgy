
import { Link } from 'react-router';

export default function NoEncontrado() {
  return (
    <section className="seccion stack">
      <h2>Página no encontrada</h2>

      <p>
        La página que buscas no existe.
      </p>

      <Link to="/" className="btn enlace-btn">
        Volver a Mi nevera
      </Link>
    </section>
  );
}
