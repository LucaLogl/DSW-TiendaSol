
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

    obtenerDe(idUsuario) {
        return this.pedidos.filter(
            (pedido) => pedido.comprador.id === idUsuario || pedido.vendedor.id === idUsuario
        );
    }

}