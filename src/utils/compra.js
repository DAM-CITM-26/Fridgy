export function anadirArticuloCompra(articulos, datos) {
  const nuevoId = articulos.reduce(
    (maximo, articulo) => Math.max(maximo, articulo.id),
    0
  ) + 1;

  const nuevoArticulo = {
    id: nuevoId,
    nombre: datos.nombre.trim(),
    cantidad: Number(datos.cantidad),
    unidad: datos.unidad,
    comprado: false
  };

  return [...articulos, nuevoArticulo];
}


export function alternarComprado(articulos, id) {
  return articulos.map((articulo) =>
    articulo.id === id
      ? { ...articulo, comprado: !articulo.comprado }
      : articulo
  );
}


export function quitarArticuloCompra(articulos, id) {
  return articulos.filter(
    (articulo) => articulo.id !== id
  );
}


export function separarArticulosCompra(articulos) {
  return {
    pendientes: articulos.filter(
      (articulo) => !articulo.comprado
    ),

    comprados: articulos.filter(
      (articulo) => articulo.comprado
    )
  };
}