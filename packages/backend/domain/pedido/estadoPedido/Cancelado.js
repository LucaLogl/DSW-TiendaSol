import { EstadoPedido } from "./EstadoPedido.js";

export class Cancelado extends EstadoPedido {

    constructor() {
        super();
        this.estadoPedido = "CANCELADO";
        this.sgtesEstadosPosibles = [];
    }

    accion(pedido) {
        for (const item of pedido.items) {
            item.producto.aumentarStock(item.cantidad);
        }
    }
}