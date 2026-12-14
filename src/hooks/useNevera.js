import { useState, useEffect } from 'react';

import datos from '../data/datos.json';
import {
  anadirProducto,
  eliminarProducto
} from '../utils/logica.js';


const CLAVE_NEVERA = 'fridgy-productos';

function cargarProductos() {
  try {
    const guardados = localStorage.getItem(CLAVE_NEVERA);

    if (guardados === null) {
      return datos.PRODUCTOS;
    }

    const productos = JSON.parse(guardados);

    return Array.isArray(productos)
      ? productos
      : datos.PRODUCTOS;

  } catch {
    return datos.PRODUCTOS;
  }
}

export default function useNevera() {

  const [productos, setProductos] = useState(cargarProductos);

  useEffect(() => {
    try {
      localStorage.setItem(
        CLAVE_NEVERA,
        JSON.stringify(productos)
      );
    } catch {
    }
  }, [productos]);

  function agregarProducto(producto) {
    setProductos((anteriores) =>
      anadirProducto(anteriores, producto)
    );
  }

  function quitarProducto(id) {
    setProductos((anteriores) =>
      eliminarProducto(anteriores, id)
    );
  }


  return {
    productos,
    agregarProducto,
    quitarProducto
  };
}
