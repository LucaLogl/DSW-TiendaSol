import { EstadoPedido } from "./EstadoPedido.js";

export class Confirmado extends EstadoPedido {

    constructor() {
        super();
        this.estadoPedido = "CONFIRMADO";
        this.sgtesEstadosPosibles = ["EN_PREPARACION", "CANCELADO"];
        this.usuariosPermitidos = ["VENDEDOR"];
    }

    accion(pedido) {}
}


