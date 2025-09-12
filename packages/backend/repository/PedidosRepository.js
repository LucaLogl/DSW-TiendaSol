
export class PedidosRepository {

    constructor() {
        if (PedidosRepository.instance) {
            return PedidosRepository.instance;
        }
        PedidosRepository.instance = this;
        this.pedidos = [];
    }


    agregarPedido(nuevoPedido) {
    return new Promise((resolve) => {
        this.pedidos.push(nuevoPedido);
        resolve(nuevoPedido);
    });
}

    eliminarPedido() {
    }

    obtenerPorID(id) {
        return this.pedidos.find(pedido => pedido.id === id);
    }

    /*obtenerPorID(id) {
        return new Promise((resolve, reject) => {
            const pedido = this.pedidos.find(pedido => pedido.id === id);
            if (!pedido) {
                return reject(new Error(`Pedido con id ${id} no encontrado`));
            }
            resolve(pedido);
        });
    }*/

    obtenerDe(idUsuario) {
        return this.pedidos.filter(
            (pedido) => pedido.comprador.id === idUsuario || pedido.vendedor.id === idUsuario
        );
    }
    /*obtenerDe(idUsuario) {
        return new Promise((resolve) => {
            const pedidosUsuario = this.pedidos.filter(
                (pedido) =>
                    pedido.comprador.id === idUsuario ||
                    pedido.vendedor.id === idUsuario
            );
            resolve(pedidosUsuario);
        });
    }*/


    existePedido(idPedido) {
        return this.pedidos.some(pedido => pedido.id === idPedido);
    }

}