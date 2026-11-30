
import { useParams } from 'react-router';

export default function DetalleReceta() {
  const { id } = useParams();

  return (
    <section>
      <h2>Ficha de receta</h2>
      <p>Receta seleccionada: {id}</p>
      <p>Detalle pendiente de implementar.</p>
    </section>
  );
}
