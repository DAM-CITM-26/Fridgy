
import { useState, useEffect } from 'react';
import { obtenerDetalleReceta } from '../data/api.js';

export default function useReceta(id) {
  const [estado, setEstado] = useState({
    id: null,
    receta: null,
    cargando: false,
    error: null
  });

  const [intento, setIntento] = useState(0);

  const idActual = String(id ?? '').trim();

  useEffect(() => {
    let ignorar = false;

    // Si no hay ID, no consultamos la API
    if (!idActual) {
      setEstado({
        id: idActual,
        receta: null,
        cargando: false,
        error: null
      });
      return;
    }

    // Empezamos una nueva consulta
    setEstado({
      id: idActual,
      receta: null,
      cargando: true,
      error: null
    });

    async function cargarReceta() {
      try {
        const resultado = await obtenerDetalleReceta(idActual);

        if (!ignorar) {
          setEstado({
            id: idActual,
            receta: resultado,
            cargando: false,
            error: null
          });
        }
      } catch (err) {
        if (!ignorar) {
          setEstado({
            id: idActual,
            receta: null,
            cargando: false,
            error: err.message || 'Error al cargar la receta.'
          });
        }
      }
    }

    cargarReceta();

    // Evita actualizar el estado con respuestas antiguas
    return () => {
      ignorar = true;
    };
  }, [idActual, intento]);

  function reintentar() {
    setIntento((anterior) => anterior + 1);
  }

  // No mostrar los datos de otro ID mientras cambia la ruta
  const idPendiente = estado.id !== idActual;

  const receta = idPendiente ? null : estado.receta;
  const cargando = Boolean(idActual) &&
    (idPendiente || estado.cargando);
  const error = idPendiente ? null : estado.error;

  const noEncontrada = !cargando && !error && !receta;

  return {
    receta,
    cargando,
    error,
    noEncontrada,
    reintentar
  };
}
