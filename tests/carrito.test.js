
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


    it('CP-02: debe agregar dos productos diferentes', () => {
        const carrito = new Carrito();

    carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: 2
    });

    carrito.agregarProducto({
        id: 2,
        nombre: 'Mouse',
        precio: 15,
        cantidad: 1
    });

    expect(carrito.productos).toHaveLength(2);
    expect(carrito.productos[1].nombre).toBe('Mouse');
    });

    it('CP-19: debe rechazar productos con cantidad igual a cero', () => {
    const carrito = new Carrito();

    expect(() => {
        carrito.agregarProducto({
            id: 3,
            nombre: 'Monitor',
            precio: 150,
            cantidad: 0
        });
    }).toThrow('La cantidad debe ser un número positivo');
});

it('CP-05: debe calcular el subtotal de un producto', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: 2
    });

    expect(carrito.calcularSubtotal()).toBe(50);
});

it('CP-18: debe rechazar productos con precio negativo', () => {
    const carrito = new Carrito();

    expect(() => {
        carrito.agregarProducto({
            id: 4,
            nombre: 'Audífonos',
            precio: -10,
            cantidad: 1
        });
    }).toThrow('El precio debe ser un número no negativo');
});

it('CP-04: debe rechazar productos sin nombre', () => {
    const carrito = new Carrito();

    expect(() => {
        carrito.agregarProducto({
            id: 5,
            nombre: '',
            precio: 20,
            cantidad: 1
        });
    }).toThrow('El nombre del producto es obligatorio');
});

it('CP-08: debe calcular el total de un carrito vacío', () => {
    const carrito = new Carrito();

    expect(carrito.calcularTotal()).toBe(0);
});

it('CP-09: debe aplicar un descuento del 10%', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 100,
        cantidad: 2
    });

    expect(carrito.calcularTotal(10)).toBe(180);
});

it('CP-10: debe mantener el total cuando el descuento es del 0%', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 100,
        cantidad: 2
    });

    expect(carrito.calcularTotal(0)).toBe(200);
});

it('CP-11: debe calcular cero cuando el descuento es del 100%', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
        id: 2,
        nombre: 'Monitor',
        precio: 150,
        cantidad: 2
    });

    expect(carrito.calcularTotal(100)).toBe(0);
});

it('CP-12: debe rechazar descuentos superiores al 100%', () => {
    const carrito = new Carrito();

    expect(() => {
        carrito.calcularTotal(120);
    }).toThrow('El descuento debe estar entre 0 y 100');
});

it('CP-13: debe rechazar descuentos negativos', () => {
    const carrito = new Carrito();

    expect(() => {
        carrito.calcularTotal(-10);
    }).toThrow('El descuento debe estar entre 0 y 100');
});

it('CP-14: debe actualizar la cantidad de un producto', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: 2
    });

    carrito.actualizarCantidad(1, 5);

    expect(carrito.productos[0].cantidad).toBe(5);
    expect(carrito.calcularSubtotal()).toBe(125);
});

it('CP-15: debe eliminar un producto existente del carrito', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: 2
    });

    carrito.agregarProducto({
        id: 2,
        nombre: 'Mouse',
        precio: 15,
        cantidad: 1
    });

    carrito.eliminarProducto(1);

    expect(carrito.productos).toHaveLength(1);
    expect(carrito.productos[0].id).toBe(2);
    expect(carrito.calcularSubtotal()).toBe(15);
});

it('CP-16: debe rechazar la eliminación de un producto inexistente', () => {
    const carrito = new Carrito();

    expect(() => {
        carrito.eliminarProducto(99);
    }).toThrow('El producto no existe en el carrito');
});

it('CP-17: debe rechazar la actualización de un producto inexistente', () => {
    const carrito = new Carrito();

    expect(() => {
        carrito.actualizarCantidad(99, 5);
    }).toThrow('El producto no existe en el carrito');
});

it('CP-21: debe rechazar precios que no sean numéricos', () => {
    const carrito = new Carrito();

    expect(() => {
        carrito.agregarProducto({
            id: 3,
            nombre: 'Audífonos',
            precio: 'veinte',
            cantidad: 1
        });
    }).toThrow('El precio debe ser un número no negativo');
});

it('CP-03: debe aceptar un producto con cantidad mínima de 1', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
        id: 3,
        nombre: 'Memoria USB',
        precio: 10,
        cantidad: 1
    });

    expect(carrito.productos).toHaveLength(1);
    expect(carrito.productos[0].cantidad).toBe(1);
    expect(carrito.calcularSubtotal()).toBe(10);
});

it('CP-06: debe calcular el total de varios productos', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: 2
    });

    carrito.agregarProducto({
        id: 2,
        nombre: 'Mouse',
        precio: 15,
        cantidad: 1
    });

    expect(carrito.calcularTotal()).toBe(65);
});

it('CP-07: debe calcular cero cuando el producto tiene precio cero', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
        id: 3,
        nombre: 'Producto gratuito',
        precio: 0,
        cantidad: 2
    });

    expect(carrito.calcularSubtotal()).toBe(0);
    expect(carrito.calcularTotal()).toBe(0);
});

it('CP-20: debe rechazar productos con cantidad negativa', () => {
    const carrito = new Carrito();

    expect(() => {
        carrito.agregarProducto({
            id: 4,
            nombre: 'Audífonos',
            precio: 30,
            cantidad: -2
        });
    }).toThrow('La cantidad debe ser un número positivo');
});

it('CP-22: debe rechazar productos sin identificador', () => {
    const carrito = new Carrito();

    expect(() => {
        carrito.agregarProducto({
            nombre: 'Teclado',
            precio: 25,
            cantidad: 1
        });
    }).toThrow('El identificador del producto es obligatorio');
});

it('CP-23: debe rechazar cantidades inválidas al actualizar un producto', () => {
    const carrito = new Carrito();

    carrito.agregarProducto({
        id: 1,
        nombre: 'Teclado',
        precio: 25,
        cantidad: 2
    });

    expect(() => {
        carrito.actualizarCantidad(1, 0);
    }).toThrow('La cantidad debe ser un número positivo');
});

});
