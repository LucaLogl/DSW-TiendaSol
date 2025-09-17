import { EstadoPedido } from "./EstadoPedido.js";

export class Entregado extends EstadoPedido {

    constructor() {
        super();
        this.estadoPedido = "ENTREGADO";
        this.sgtesEstadosPosibles = [];
        this.usuariosPermitidos = ["ADMINISTRADOR", "VENDEDOR"]; // ???? es correcto que el adminsitrador haga esto? sería el vendedor?
    }

    accion(pedido) {}
}