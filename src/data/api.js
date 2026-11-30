
import {
  adaptarRecetaResumen,
  adaptarRecetaDetalle
} from '../utils/recetas.js';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

async function obtenerJSON(url) {
  let respuesta;

  try {
    respuesta = await fetch(url);
  } catch {
    throw new Error('No se ha podido conectar con TheMealDB.');
  }

  if (!respuesta.ok) {
    throw new Error(`Error HTTP: ${respuesta.status}`);
  }

  try {
    return await respuesta.json();
  } catch {
    throw new Error('La respuesta de la API no es válida.');
  }
}

export async function buscarRecetasPorIngrediente(ingrediente) {
  const texto = ingrediente.trim();

  if (!texto) {
    return [];
  }

  const url = `${BASE_URL}/filter.php?i=${encodeURIComponent(texto)}`;
  const datos = await obtenerJSON(url);

  const recetas = Array.isArray(datos.meals) ? datos.meals : [];

  return recetas.map(adaptarRecetaResumen);
}

export async function obtenerDetalleReceta(id) {
  const identificador = String(id).trim();

  if (!identificador) {
    return null;
  }

  const url = `${BASE_URL}/lookup.php?i=${encodeURIComponent(identificador)}`;
  const datos = await obtenerJSON(url);

  const receta = Array.isArray(datos.meals) ? datos.meals[0] : null;

  if (!receta) {
    return null;
  }

  return adaptarRecetaDetalle(receta);
}
