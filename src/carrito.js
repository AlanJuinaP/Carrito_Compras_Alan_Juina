
function validarCantidad(cantidad) {
    if (typeof cantidad !== 'number' || cantidad <= 0) {
        throw new Error('La cantidad debe ser un número positivo');
    }
}

function validarDescuento(descuento) {
    if (typeof descuento !== 'number' || descuento < 0 || descuento > 100) {
        throw new Error('El descuento debe estar entre 0 y 100');
    }
}

export class Carrito {
    constructor() {
        this.productos = [];
    }

    agregarProducto(producto) {
    if (producto.id === undefined || producto.id === null || producto.id === '') {
        throw new Error('El identificador del producto es obligatorio');
    }

    if (!producto.nombre || typeof producto.nombre !== 'string' || !producto.nombre.trim()) {
        throw new Error('El nombre del producto es obligatorio');
    }

    if (typeof producto.precio !== 'number' || producto.precio < 0) {
        throw new Error('El precio debe ser un número no negativo');
    }

    validarCantidad(producto.cantidad);

    

    this.productos.push(producto);
}

actualizarCantidad(id, nuevaCantidad) {
    validarCantidad(nuevaCantidad);

    const producto = this.productos.find(producto => producto.id === id);

    if (!producto) {
        throw new Error('El producto no existe en el carrito');
    }

    producto.cantidad = nuevaCantidad;
}

eliminarProducto(id) {
    const indice = this.productos.findIndex(producto => producto.id === id);

    if (indice === -1) {
        throw new Error('El producto no existe en el carrito');
    }

    this.productos.splice(indice, 1);
}

    calcularSubtotal() {
        return this.productos.reduce((total, producto) => {
            return total + (producto.precio * producto.cantidad);
        }, 0);
    }

calcularTotal(descuento = 0) {
    validarDescuento(descuento);

    const subtotal = this.calcularSubtotal();
    const montoDescuento = subtotal * (descuento / 100);

    return subtotal - montoDescuento;
    }
}
