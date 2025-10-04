

export class ItemPedidoDTO {

    constructor(item) {
        this.productoId = item.producto._id;
        this.nombreProducto = item.producto.nombre;
        this.cantidad = item.cantidad;
        this.precioUnitario = item.precioUnitario;
    }
}