export function adaptarRecetaResumen(receta) {
  return {
    id: receta.idMeal,
    nombre: receta.strMeal,
    imagen: receta.strMealThumb || null
  };
}

export function adaptarRecetaDetalle(receta) {
  const ingredientes = [];

  for (let i = 1; i <= 20; i++) {
    const nombre = receta[`strIngredient${i}`]?.trim();
    const cantidad = receta[`strMeasure${i}`]?.trim() || '';

    if (nombre) {
      ingredientes.push({
        nombre,
        cantidad
      });
    }
  }

  return {
    id: receta.idMeal,
    nombre: receta.strMeal,
    imagen: receta.strMealThumb || null,
    ingredientes,
    instrucciones: receta.strInstructions || ''
  };
  
}

const EQUIVALENCIAS = {
  egg: 'huevo',
  eggs: 'huevo',
  huevo: 'huevo',
  huevos: 'huevo',

  tomato: 'tomate',
  tomatoes: 'tomate',
  tomate: 'tomate',
  tomates: 'tomate',

  onion: 'cebolla',
  onions: 'cebolla',
  cebolla: 'cebolla',
  cebollas: 'cebolla',

  milk: 'leche',
  leche: 'leche',

  rice: 'arroz',
  arroz: 'arroz',

  chicken: 'pollo',
  pollo: 'pollo',

  potato: 'patata',
  potatoes: 'patata',
  patata: 'patata',
  patatas: 'patata'
};

/* Normalizar los nombres para poder compararlos */
function normalizarNombre(nombre) {
  return String(nombre ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .replace(/\s+/g, ' ');
}

/* Obtener el nombre común de un ingrediente */
function nombreComparable(nombre) {
  const texto = normalizarNombre(nombre);

  return EQUIVALENCIAS[texto] || texto;
}

/* Comparar ingredientes de receta y nevera */
export function compararIngredientes(ingredientes, productos) {
  const nombresNevera = new Set(
    productos
      .map((producto) => nombreComparable(producto.nombre))
      .filter(Boolean)
  );

  return ingredientes.map((ingrediente) => {
    const nombre = nombreComparable(ingrediente.nombre);

    return {
      ...ingrediente,
      disponible: Boolean(nombre) && nombresNevera.has(nombre)
    };
  });
}
