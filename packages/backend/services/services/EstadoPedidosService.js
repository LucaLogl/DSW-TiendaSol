import {Pendiente} from "../../domain/pedido/estadoPedido/Pendiente.js";
import {Confirmado} from "../../domain/pedido/estadoPedido/Confirmado.js";
import {EnPreparacion} from "../../domain/pedido/estadoPedido/EnPreparacion.js";
import {Entregado} from "../../domain/pedido/estadoPedido/Entregado.js";
import {Enviado} from "../../domain/pedido/estadoPedido/Enviado.js";
import {Cancelado} from "../../domain/pedido/estadoPedido/Cancelado.js";

export class EstadoPedidosService {

    constructor() {
        if (EstadoPedidosService.instance) {
            return EstadoPedidosService.instance;
        }
        EstadoPedidosService.instance = this;

        this.estados = [new Pendiente(), new Confirmado(), new EnPreparacion(), new Entregado(), new Enviado(), new Cancelado()];
    }

    obtenerEstadoPedido(estado) {
        return this.estados.find(e => e.estadoPedido === estado) || null;
    }

    puedePasarAEstado(estadoAnterior, nuevoEstado) {
        return estadoAnterior.puedeSerSiguiente(nuevoEstado);
    }
    
    tienePermiso(rolUsuario, estado) {
        const estadoClase = this.obtenerEstadoPedido(estado);
        return estadoClase.tienePermiso(rolUsuario);
    }

}
