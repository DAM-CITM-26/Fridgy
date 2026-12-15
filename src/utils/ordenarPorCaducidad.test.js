import { describe, it, expect } from 'vitest';

import { ordenarPorCaducidad } from './logica.js';

describe('ordenarPorCaducidad', () => {

    it('ordena los productos de la fecha más próxima a la más lejana', () => {
    const productos = [
      {
        id: 1,
        nombre: 'Rice',
        caduca: '2026-12-30'
      },
      {
        id: 2,
        nombre: 'Milk',
        caduca: '2026-12-17'
      },
      {
        id: 3,
        nombre: 'Eggs',
        caduca: '2026-12-22'
      }
    ];

    const resultado = ordenarPorCaducidad(productos);

    expect(resultado.map((producto) => producto.id)).toEqual([
      2,
      3,
      1
    ]);
  });


  it('devuelve una lista vacía si no hay productos', () => {
    const productos = [];

    const resultado = ordenarPorCaducidad(productos);

    expect(resultado).toEqual([]);
  });


  it('no modifica el orden de la lista original', () => {
    const productos = [
      {
        id: 1,
        nombre: 'Yogurt',
        caduca: '2026-12-25'
      },
      {
        id: 2,
        nombre: 'Tomatoes',
        caduca: '2026-12-18'
      }
    ];

    const resultado = ordenarPorCaducidad(productos);

    expect(productos.map((producto) => producto.id)).toEqual([
      1,
      2
    ]);

    expect(resultado.map((producto) => producto.id)).toEqual([
      2,
      1
    ]);

    expect(resultado).not.toBe(productos);
  });

});
