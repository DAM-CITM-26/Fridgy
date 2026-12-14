import { useState, useEffect } from 'react';

import {
  anadirArticuloCompra,
  alternarComprado,
  quitarArticuloCompra
} from '../utils/compra.js';

const CLAVE_COMPRA = 'fridgy-compra';


function cargarCompra() {
  try {
    const guardados = localStorage.getItem(CLAVE_COMPRA);

    if (guardados === null) {
      return [];
    }

    const articulos = JSON.parse(guardados);

    return Array.isArray(articulos)
      ? articulos
      : [];

  } catch {
    return [];
  }
}


export default function useCompra() {
  const [listaCompra, setListaCompra] = useState(cargarCompra);


  useEffect(() => {
    try {
      localStorage.setItem(
        CLAVE_COMPRA,
        JSON.stringify(listaCompra)
      );
    } catch {
    }
  }, [listaCompra]);


  function agregarArticuloCompra(datos) {
    setListaCompra((anteriores) =>
      anadirArticuloCompra(anteriores, datos)
    );
  }


  function cambiarComprado(id) {
    setListaCompra((anteriores) =>
      alternarComprado(anteriores, id)
    );
  }


  function eliminarArticuloCompra(id) {
    setListaCompra((anteriores) =>
      quitarArticuloCompra(anteriores, id)
    );
  }


  return {
    listaCompra,
    agregarArticuloCompra,
    cambiarComprado,
    eliminarArticuloCompra
  };
}