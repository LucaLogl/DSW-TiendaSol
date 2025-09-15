import { EstadoPedido } from "./EstadoPedido.js";

export class Enviado extends EstadoPedido {

    constructor() {
        super();
        this.estadoPedido = "ENVIADO";
        this.sgtesEstadosPosibles = ["ENTREGADO"];
        this.usuariosPermitidos = ["VENDEDOR"];
    }

    accion(pedido) {}
}


