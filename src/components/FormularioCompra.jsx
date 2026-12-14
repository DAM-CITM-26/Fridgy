import { useState } from 'react';

import styles from './FormularioCompra.module.css';

export default function FormularioCompra({ onAgregar }) {
  const [nombre, setNombre] = useState('');
  const [cantidad, setCantidad] = useState('1');
  const [unidad, setUnidad] = useState('ud');


  function manejarEnvio(evento) {
    evento.preventDefault();

    const nombreLimpio = nombre.trim();
    const cantidadNumero = Number(cantidad);

    if (
      !nombreLimpio ||
      !Number.isFinite(cantidadNumero) ||
      cantidadNumero <= 0
    ) {
      return;
    }

    onAgregar({
      nombre: nombreLimpio,
      cantidad: cantidadNumero,
      unidad
    });

    setNombre('');
    setCantidad('1');
    setUnidad('ud');
  }


  return (
    <form
      className={styles.formulario}
      onSubmit={manejarEnvio}
    >
      <div className={styles.campo}>
        <label htmlFor="compra-nombre">
          Producto
        </label>

        <input
          id="compra-nombre"
          type="text"
          value={nombre}
          onChange={(evento) =>
            setNombre(evento.target.value)
          }
          placeholder="Ej. Huevos"
          required
        />
      </div>


      <div className={styles.fila}>
        <div className={styles.campo}>
          <label htmlFor="compra-cantidad">
            Cantidad
          </label>

          <input
            id="compra-cantidad"
            type="number"
            min="0.01"
            step="any"
            value={cantidad}
            onChange={(evento) =>
              setCantidad(evento.target.value)
            }
            required
          />
        </div>


        <div className={styles.campo}>
          <label htmlFor="compra-unidad">
            Unidad
          </label>

          <select
            id="compra-unidad"
            value={unidad}
            onChange={(evento) =>
              setUnidad(evento.target.value)
            }
          >
            <option value="ud">ud</option>
            <option value="g">g</option>
            <option value="kg">kg</option>
            <option value="ml">ml</option>
            <option value="l">l</option>
          </select>
        </div>
      </div>


      <button
        type="submit"
        className={styles.boton}
      >
        Añadir a la compra
      </button>
    </form>
  );
}