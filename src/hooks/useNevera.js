
import { useState } from 'react';
import datos from '../data/datos.json';
import { anadirProducto } from '../utils/logica.js';

export default function useNevera() {
  const [productos, setProductos] = useState(datos.PRODUCTOS);

  function agregarProducto(producto) {
    setProductos((anteriores) =>
      anadirProducto(anteriores, producto)
    );
  }

  return {
    productos,
    agregarProducto
  };
}
