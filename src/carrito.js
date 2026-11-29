
export class Carrito {
    constructor() {
        this.productos = [];
    }

    agregarProducto(producto) {
    if (!producto.nombre || typeof producto.nombre !== 'string' || !producto.nombre.trim()) {
        throw new Error('El nombre del producto es obligatorio');
    }

    if (typeof producto.precio !== 'number' || producto.precio < 0) {
        throw new Error('El precio debe ser un número no negativo');
    }

    if (typeof producto.cantidad !== 'number' || producto.cantidad <= 0) {
        throw new Error('La cantidad debe ser un número positivo');
    }

    this.productos.push(producto);
}
    
    calcularSubtotal() {
        return this.productos.reduce((total, producto) => {
            return total + (producto.precio * producto.cantidad);
        }, 0);
    }

    calcularTotal(descuento = 0) {
        if (typeof descuento !== 'number' || descuento < 0 || descuento > 100) {
            throw new Error('El descuento debe estar entre 0 y 100');
    }

        const subtotal = this.calcularSubtotal();
        const montoDescuento = subtotal * (descuento / 100);

        return subtotal - montoDescuento;
    }
}
