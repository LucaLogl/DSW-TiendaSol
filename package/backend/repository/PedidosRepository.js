
export class PedidoRepository {

    constructor() {
        if (PedidoRepository.instance) {
            return PedidoRepository.instance;
        }
        PedidoRepository.instance = this;
        this.pedidos = [];
    }

    agregarPedido() {
    }

    eliminarPedido() {
    }

    obtenerPorID(id) {
    }

    obtenerDe(usuario) {
    }


}