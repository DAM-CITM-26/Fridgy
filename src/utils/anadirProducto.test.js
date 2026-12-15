import { describe, it, expect } from 'vitest';

import { anadirProducto } from './logica.js';

describe('anadirProducto', () => {

  it('añade correctamente un producto a la nevera', () => {
    const productos = [
      {
        id: 1,
        nombre: 'Leche',
        cantidad: 1,
        unidad: 'l',
        caduca: '2026-12-20'
      }
    ];

    const nuevoProducto = {
      id: 2,
      nombre: 'Huevos',
      cantidad: 6,
      unidad: 'ud',
      caduca: '2026-12-28'
    };

    const resultado = anadirProducto(
      productos,
      nuevoProducto
    );

    expect(resultado).toEqual([
      {
        id: 1,
        nombre: 'Leche',
        cantidad: 1,
        unidad: 'l',
        caduca: '2026-12-20'
      },
      {
        id: 2,
        nombre: 'Huevos',
        cantidad: 6,
        unidad: 'ud',
        caduca: '2026-12-28'
      }
    ]);
  });


  it('permite añadir un producto a una lista vacía', () => {
    const productos = [];

    const nuevoProducto = {
      id: 1,
      nombre: 'Tomates',
      cantidad: 4,
      unidad: 'ud',
      caduca: '2026-12-30'
    };

    const resultado = anadirProducto(
      productos,
      nuevoProducto
    );

    expect(resultado).toEqual([
      nuevoProducto
    ]);
  });


  it('no modifica la lista original de productos', () => {
    const productoInicial = {
      id: 1,
      nombre: 'Yogur',
      cantidad: 2,
      unidad: 'ud',
      caduca: '2026-12-22'
    };

    const nuevoProducto = {
      id: 2,
      nombre: 'Manzanas',
      cantidad: 3,
      unidad: 'ud',
      caduca: '2026-12-27'
    };

    const productos = [productoInicial];

    const resultado = anadirProducto(
      productos,
      nuevoProducto
    );

    expect(productos).toEqual([
      productoInicial
    ]);

    expect(resultado).not.toBe(productos);

    expect(resultado).toHaveLength(2);
  });

});
