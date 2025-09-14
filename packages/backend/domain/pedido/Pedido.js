import {ItemPedido} from "./ItemPedido.js";
import {EstadoPedido} from "./EstadoPedido.js";
import {PedidosService} from "../../services/PedidosService.js";
import {EstadoPedidosService} from "../../services/EstadoPedidosService.js";

export class Pedido {

    constructor(id, comprador, vendedor, items,total, moneda, direccionEntrega) {
        this.estadoPedidoService = new EstadoPedidosService() // TODO: REVISAR!!!
        this.id = id;
        this.comprador = comprador;
        this.vendedor = vendedor;
        this.items = items;
        this.total = total;
        this.moneda = moneda;
        this.direccionEntrega = direccionEntrega;
        this.estado = this.estadoPedidoService.obtenerEstadoPedido("PENDIENTE");
        this.fechaCreacion = new Date(Date.now());
        this.historialEstados = [];
    }

    calcularTotal() {
        this.total = this.items.reduce((acum, item) => {
            return acum + (item.subtotal());
        }, 0);
        return this.total;
    }

    actualizarStock() {
        this.items.forEach(item => {
            item.actualizarStock();
        });
    }

    agregarCambioEstado(cambio) {
        this.historialEstados.push(cambio);
    }

    actualizarEstado(nuevoEstado, quien, motivo) {

        const estadoAnterior = this.estado;
        this.estado = nuevoEstado;
        this.historialEstados.push(estadoAnterior);
    }
}