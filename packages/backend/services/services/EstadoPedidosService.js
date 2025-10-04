import {Pendiente} from "../../domain/pedido/estadoPedido/Pendiente.js";
import {Confirmado} from "../../domain/pedido/estadoPedido/Confirmado.js";
import {EnPreparacion} from "../../domain/pedido/estadoPedido/EnPreparacion.js";
import {Entregado} from "../../domain/pedido/estadoPedido/Entregado.js";
import {Enviado} from "../../domain/pedido/estadoPedido/Enviado.js";
import {Cancelado} from "../../domain/pedido/estadoPedido/Cancelado.js";

export class EstadoPedidosService {

    constructor() {

        this.estados = [new Pendiente(), new Confirmado(), new EnPreparacion(), new Entregado(), new Enviado(), new Cancelado()];
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    obtenerEstadoPedido(estado) {
        return this.estados.find(e => e.estadoPedido === estado) || null;
    }

    puedePasarAEstado(estadoAnterior, nuevoEstado) {
        const estado = this.obtenerEstadoPedido(estadoAnterior);
        return estado.puedeSerSiguiente(nuevoEstado);
    }

}
