import { EstadoPedido } from "./EstadoPedido.js";

export class Pendiente extends EstadoPedido {

    constructor() {
        super();
        this.estadoPedido = "PENDIENTE";
        this.sgtesEstadosPosibles = ["CANCELADO", "CONFIRMADO"];
    }

    accion(pedido) {}
}


