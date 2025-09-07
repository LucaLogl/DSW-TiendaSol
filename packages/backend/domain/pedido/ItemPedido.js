
export class ItemPedido {

    constructor(producto, cantidad, precioUnitario) {
        this.producto = producto;
        this.cantidad = cantidad;
        this.precioUnitario = precioUnitario;
    }

    subtotal() {
        return this.cantidad * this.precioUnitario;
    }
    validarStock() {
        // True si el producto está activo y hay suficiente stock
        return this.producto.activo && this.producto.stock >= this.cantidad;
    }

}