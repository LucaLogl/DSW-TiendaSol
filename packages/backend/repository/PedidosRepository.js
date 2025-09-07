
export class PedidoRepository {

    constructor() {
        if (PedidoRepository.instance) {
            return PedidoRepository.instance;
        }
        PedidoRepository.instance = this;
        this.pedidos = [];
    }

    agregarPedido(nuevoPedido) {
        this.pedidos.push(nuevoPedido);
        return nuevoPedido;
    }

    eliminarPedido() {
    }

    obtenerPorID(id) {
    }

    obtenerDe(usuario) {
    }


}