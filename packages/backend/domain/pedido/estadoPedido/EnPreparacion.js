import { EstadoPedido } from "./EstadoPedido.js";

export class EnPreparacion extends EstadoPedido {

    constructor() {
        super();
        this.estadoPedido = "EN_PREPARACION";
        this.sgtesEstadosPosibles = ["ENVIADO", "CANCELADO"];
        this.usuariosPermitidos = ["VENDEDOR"];
    }

    accion(pedido) {}
}



