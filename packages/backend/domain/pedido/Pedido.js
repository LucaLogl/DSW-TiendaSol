import {ItemPedido} from "./ItemPedido.js";
import {EstadoPedido} from "./estadoPedido/EstadoPedido.js";
import {PedidosService} from "../../services/services/PedidosService.js";
import {EstadoPedidosService} from "../../services/services/EstadoPedidosService.js";

export class Pedido {

    constructor(id, comprador, vendedor, items,total, moneda, direccionEntrega, estado) {
        this.id = id;
        this.comprador = comprador;
        this.vendedor = vendedor;
        this.items = items;
        this.total = total;
        this.moneda = moneda;
        this.direccionEntrega = direccionEntrega;
        this.estado = estado;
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

    actualizarEstado(nuevoEstado, cambio) {
        this.estado = nuevoEstado;
        this.historialEstados.push(cambio);
        this.estado.accion(this);
    }

}