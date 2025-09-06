import {UsuariosService} from "./UsuariosService.js";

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
    }

    actualizarEstado(pedido, nuevoEstado, quien, motivo) {
    }

    obtenerPedidosDeUsuario(idUsuario) {
        if(!UsuariosService.constructor().existeUsuario(idUsuario)) {
            return null;
        }
        return PedidosRepository.constructor().obtenerDe(idUsuario);
    }
}

