
export function fechaHoy(fecha) {
  const ano = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');

  return `${ano}-${mes}-${dia}`;
}


export function diasHasta(fecha, hoy) {
  const fechaProducto = Date.parse(`${fecha}T00:00:00Z`);
  const fechaActual = Date.parse(`${hoy}T00:00:00Z`);

  return Math.round(
    (fechaProducto - fechaActual) / (1000 * 60 * 60 * 24)
  );
}

export function fechaCorta(fecha) {
  return new Date(`${fecha}T00:00:00Z`).toLocaleDateString(
    'es-ES',
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC'
    }
  );
}

export function estadoCaducidad(dias) {
  if (dias < 0) return 'Caducado';
  if (dias <= 3) return 'Caduca pronto';
  return 'En buen estado';
}

export function ordenarPorCaducidad(productos) {
  return [...productos].sort(
    (a, b) => a.caduca.localeCompare(b.caduca)
  );
}

export function anadirProducto(productos, producto) {
  return [...productos, producto];
}



export function textoCaducidad(dias) {
  if (dias < 0) return 'Caducado';
  if (dias === 0) return 'Hoy';
  if (dias === 1) return '1 día';
  return `${dias} días`;
}

export function eliminarProducto(productos, id) {
  return productos.filter(
    (producto) => producto.id !== id
  );
}

export function clasificarAvisosCaducidad(productos, hoy) {
  const caducados = [];
  const proximos = [];

  for (const producto of productos) {
    const dias = diasHasta(producto.caduca, hoy);

    if (dias < 0) {
      caducados.push({
        id: producto.id,
        nombre: producto.nombre,
        dias
      });
    } else if (dias <= 3) {
      proximos.push({
        id: producto.id,
        nombre: producto.nombre,
        dias
      });
    }
  }

  return {
    caducados,
    proximos
  };
}
