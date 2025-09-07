import {PedidoRepository} from "../repository/PedidosRepository";
import {Notificacion} from "../domain/Notificacion";
import {NotificacionService} from "./NotificacionService";
import {EstadoPedidosService} from "./EstadoPedidosService";
import {CambioEstadoPedido} from "../domain/pedido/CambioEstadoPedido";

const {ProductosRepository} = require("../repository/ProductosRepository");

export class PedidosService {

    constructor() {
        if (PedidosService.instance) {
            return PedidosService.instance;
        }
        PedidosService.instance = this;
    }

    crearPedido(body) {
    }

    obtenerPorID(id) {
        PedidoRepository.constructor().obtenerPorID(id);
    }

    actualizarEstado(pedido, nuevoEstado, quien, motivo) {
        pedido.estado = EstadoPedidosService.constructor().obtenerEstadoPedido(nuevoEstado);

        const cambio = new CambioEstadoPedido(nuevoEstado, quien, motivo);
        pedido.historialEstados.push(cambio);

        NotificacionService.constructor().notificarUsuarioPorCambioEstado(pedido, nuevoEstado);
    }

    obtenerPedidosDeUsuario(usuario) {
    }

    existePedido(idPedido) {
        return PedidosRepository.constructor().existePedido(idPedido);
    }

    puedePasarAEstado(idPedido, nuevoEstado) {
        const pedido = this.obtenerPorID(idPedido);

        return EstadoPedidosService.constructor().puedePasarAEstado(pedido.estado, nuevoEstado);
        // pedido.puedePasarAEstado(nuevoEstado);
    }
}

