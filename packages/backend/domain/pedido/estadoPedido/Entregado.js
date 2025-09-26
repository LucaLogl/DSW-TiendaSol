import { EstadoPedido } from "./EstadoPedido.js";

export class Entregado extends EstadoPedido {

    constructor() {
        super();
        this.estadoPedido = "ENTREGADO";
        this.sgtesEstadosPosibles = [];
    }

    accion(pedido) {}
}