
export class Carrito {
    constructor() {
        this.productos = [];
    }

    agregarProducto(producto) {
        if (typeof producto.cantidad !== 'number' || producto.cantidad <= 0) {
        throw new Error('La cantidad debe ser un número positivo');
    }

    this.productos.push(producto);

    }
}
