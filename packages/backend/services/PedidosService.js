import {PedidosRepository} from "../repository/PedidosRepository";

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
        return  PedidosRepository.constructor().obtenerPorID(id);

    }

    actualizarEstado(pedido, nuevoEstado, quien, motivo) {
    }

    obtenerPedidosDeUsuario(usuario) {
    }
}

