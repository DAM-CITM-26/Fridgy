
import { Link } from 'react-router';

export default function NoEncontrado() {
  return (
    <section>
      <h2>Página no encontrada</h2>
      <p>La dirección solicitada no existe.</p>
      <Link to="/">Volver a Mi nevera</Link>
    </section>
  );
}
