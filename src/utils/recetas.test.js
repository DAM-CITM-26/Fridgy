import { describe, it, expect } from 'vitest';

import { compararIngredientes } from './recetas.js';

describe('compararIngredientes', () => {

  it('identifica un ingrediente disponible en la nevera', () => {
    const ingredientes = [
      { nombre: 'Egg', cantidad: '2' },
      { nombre: 'Tomato', cantidad: '1' }
    ];

    const productos = [
      { id: 1, nombre: 'Huevos' }
    ];

    const resultado = compararIngredientes(
      ingredientes,
      productos
    );

    expect(resultado).toEqual([
      {
        nombre: 'Egg',
        cantidad: '2',
        disponible: true
      },
      {
        nombre: 'Tomato',
        cantidad: '1',
        disponible: false
      }
    ]);
  });


  it('no marca como disponible un ingrediente ausente', () => {
    const ingredientes = [
      { nombre: 'Chicken', cantidad: '200 g' },
      { nombre: 'Salt', cantidad: '1 cucharadita' }
    ];

    const productos = [
      { id: 1, nombre: 'Pollo' }
    ];

    const resultado = compararIngredientes(
      ingredientes,
      productos
    );

    expect(resultado[0].disponible).toBe(true);
    expect(resultado[1].disponible).toBe(false);
  });


  it('no modifica los arrays originales', () => {
    const ingredientes = [
      { nombre: 'Milk', cantidad: '100 ml' }
    ];

    const productos = [
      { id: 1, nombre: 'Leche' }
    ];

    const resultado = compararIngredientes(
      ingredientes,
      productos
    );

    expect(ingredientes).toEqual([
      { nombre: 'Milk', cantidad: '100 ml' }
    ]);

    expect(productos).toEqual([
      { id: 1, nombre: 'Leche' }
    ]);

    expect(resultado).not.toBe(ingredientes);
  });

});