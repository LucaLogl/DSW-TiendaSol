
export class PedidosRepository {

    constructor() {
        if (PedidosRepository.instance) {
            return PedidosRepository.instance;
        }
        PedidosRepository.instance = this;
        this.pedidos = [];
    }

    agregarPedido(nuevoPedido) {
        this.pedidos.push(nuevoPedido);
        return nuevoPedido;
    }

    eliminarPedido() {
    }

    obtenerPorID(id) {
        const pedido = this.pedidos.find(pedido => pedido.id === id);
        if (!pedido) {
            throw new Error(`Pedido con id ${id} no encontrado`);
        }
        return pedido;
    }

    obtenerDe(usuario) {
    }

    existePedido(idPedido) {
        return this.pedidos.some(pedido => pedido.id === idPedido);
    }

}