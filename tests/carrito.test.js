
import { describe, it, expect } from 'vitest';
import { Carrito } from '../src/carrito.js';

describe('Carrito de compras', () => {
    it('CP-01: debe agregar un producto con datos válidos', () => {
        const carrito = new Carrito();

    carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: 2
    });

    expect(carrito.productos).toHaveLength(1);
    expect(carrito.productos[0]).toEqual({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: 2
        });
    });
});
