import {EstadoPedido} from "../domain/pedido/EstadoPedido.js";

export class EstadoPedidosService {

    constructor() {
        if (EstadoPedidosService.instance) {
            return EstadoPedidosService.instance;
        }
        EstadoPedidosService.instance = this;

        const PENDIENTE = new EstadoPedido("PENDIENTE", ["CANCELADO", "CONFIRMADO"]);
        const ENTREGADO = new EstadoPedido("ENTREGADO", []);
        const CONFIRMADO = new EstadoPedido("CONFIRMADO", ["EN_PREPARACION", "CANCELADO"]);
        const EN_PREPARACION = new EstadoPedido("EN_PREPARACION", ["ENVIADO", "CANCELADO"]);
        const ENVIADO = new EstadoPedido("ENVIADO", ["ENTREGADO"]);
        const CANCELADO = new EstadoPedido("CANCELADO", []);

        this.estados = [PENDIENTE, ENTREGADO, CONFIRMADO, EN_PREPARACION, ENVIADO, CANCELADO];

    }

    obtenerEstadoPedido(estado) {
        return this.estados.find(e => e.estadoPedido === estado) || null;
    }

    puedePasarAEstado(estadoAnterior, nuevoEstado) {
        return estadoAnterior.puedeSerSiguiente(nuevoEstado);
    }

}