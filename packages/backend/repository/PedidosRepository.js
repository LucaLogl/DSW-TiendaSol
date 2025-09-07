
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
        return pedidos.find(pedido => pedido.id === id);
    }

    obtenerDe(usuario) {
    }

    existePedido(idPedido) {
        return this.pedidos.some(pedido => pedido.id === idPedido);
    }

}