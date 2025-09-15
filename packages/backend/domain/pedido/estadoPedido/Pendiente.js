import { EstadoPedido } from "./EstadoPedido.js";

export class Pendiente extends EstadoPedido {

    constructor() {
        super();
        this.estadoPedido = "PENDIENTE";
        this.sgtesEstadosPosibles = ["CANCELADO", "CONFIRMADO"];
        this.usuariosPermitidos = ["COMPRADOR"];
    }

    accion(pedido) {}
}