
import ListaProductos from '../components/ListaProductos.jsx';
import FormularioProducto from '../components/FormularioProducto.jsx';

import {
  fechaHoy,
  ordenarPorCaducidad
} from '../utils/logica.js';

export default function Inicio({ productos, onAnadir }) {
  const hoy = fechaHoy(new Date());

  return (
    <>
      <h2>Mi nevera</h2>

      <section className="seccion stack">
        <ListaProductos
          productos={ordenarPorCaducidad(productos)}
          hoy={hoy}
        />
      </section>

      <section className="seccion">
        <FormularioProducto onAnadir={onAnadir} />
      </section>
    </>
  );
}
