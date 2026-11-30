
import { useState, useEffect } from 'react';
import { buscarRecetasPorIngrediente } from '../data/api.js';

export default function useRecetas() {
  const [busqueda, setBusqueda] = useState('');
  const [recetas, setRecetas] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const ingrediente = busqueda.trim();
    let ignorar = false;

    if (!ingrediente) {
      setRecetas([]);
      setCargando(false);
      setError(null);
      return;
    }

    setCargando(true);
    setError(null);
    setRecetas([]);

    const temporizador = setTimeout(async () => {
      try {
        const resultados =
          await buscarRecetasPorIngrediente(ingrediente);

        if (!ignorar) {
          setRecetas(resultados);
        }
      } catch (err) {
        if (!ignorar) {
          setError(err.message || 'Error al buscar recetas.');
          setRecetas([]);
        }
      } finally {
        if (!ignorar) {
          setCargando(false);
        }
      }
    }, 400);

    return () => {
      ignorar = true;
      clearTimeout(temporizador);
    };
  }, [busqueda, intento]);

  function reintentar() {
    setIntento((anterior) => anterior + 1);
  }

  return {
    busqueda,
    setBusqueda,
    recetas,
    cargando,
    error,
    reintentar
  };
}
