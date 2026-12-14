import { useContext } from 'react';

import NeveraContext from '../context/NeveraContext.js';

import ListaProductos from '../components/ListaProductos.jsx';
import FormularioProducto from '../components/FormularioProducto.jsx';

import AvisoCaducidad from '../components/AvisoCaducidad.jsx';

import {
  fechaHoy,
  ordenarPorCaducidad
} from '../utils/logica.js';

export default function Inicio() {

  const {
    productos,
    agregarProducto,
    quitarProducto
  } = useContext(NeveraContext);


  const hoy = fechaHoy(new Date());

  return (
    <>
      <h2>Mi nevera</h2>

      <section className="seccion stack">
        <AvisoCaducidad
          productos={productos}
          hoy={hoy}
        />

        <ListaProductos
          productos={ordenarPorCaducidad(productos)}
          hoy={hoy}
          onEliminar={quitarProducto}
        />
      </section>


      <section className="seccion">
        <FormularioProducto
          onAnadir={agregarProducto}
        />
      </section>
    </>
  );
}
