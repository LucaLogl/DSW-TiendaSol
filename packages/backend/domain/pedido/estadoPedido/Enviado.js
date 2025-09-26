import { EstadoPedido } from "./EstadoPedido.js";

export class Enviado extends EstadoPedido {

    constructor() {
        super();
        this.estadoPedido = "ENVIADO";
        this.sgtesEstadosPosibles = ["ENTREGADO"];
    }

    accion(pedido) {}
}


