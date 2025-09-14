
export class ItemPedido {

    constructor(producto, cantidad, precioUnitario) {
        this.producto = producto;
        this.cantidad = cantidad;
        this.precioUnitario = precioUnitario;
    }

    subtotal() {
        return this.cantidad * this.precioUnitario;
    }

    actualizarStock() {
    this.producto.reducirStock(this.cantidad);
    }

    tieneStockDisponible() {

        return this.producto.estaDisponible(this.cantidad);
    }

}