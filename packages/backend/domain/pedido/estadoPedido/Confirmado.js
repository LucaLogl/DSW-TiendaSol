import { EstadoPedido } from "./EstadoPedido.js";

export class Confirmado extends EstadoPedido {

    constructor() {
        super();
        this.estadoPedido = "CONFIRMADO";
        this.sgtesEstadosPosibles = ["EN_PREPARACION", "CANCELADO"];
    }

    accion(pedido) {}
}


