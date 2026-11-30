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