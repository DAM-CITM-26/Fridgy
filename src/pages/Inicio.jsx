import { useContext } from 'react';

import styles from './Inicio.module.css';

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

      <section className={styles.seccionLista}>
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


      <section className={styles.seccionFormulario}>
        <FormularioProducto
          onAnadir={agregarProducto}
        />
      </section>
    </>
  );
}
