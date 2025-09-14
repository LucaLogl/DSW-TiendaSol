
export class PedidosRepository {

    constructor() {
        if (PedidosRepository.instance) {
            return PedidosRepository.instance;
        }
        PedidosRepository.instance = this;
        this.pedidos = [];
    }

    agregarPedido(nuevoPedido) {
        return this.pedidos.push(nuevoPedido);
    }

    eliminarPedido(id) {
        const index = this.pedidos.findIndex(pedido => pedido.id === id);
        if (index !== -1) {
            this.pedidos.splice(index, 1);
        }
    }

    obtenerPorID(id) {
        return this.pedidos.find(pedido => pedido.id === id);
    }

    obtenerDe(idUsuario) {
        return this.pedidos.filter(
            (pedido) => pedido.comprador.id === idUsuario || pedido.vendedor.id === idUsuario
        );
    }

    existePedido(idPedido) {

        return this.pedidos.some(pedido => pedido.id === idPedido);
    }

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

/*
agregarPedido(nuevoPedido) {
    return new Promise((resolve) => {
        this.pedidos.push(nuevoPedido);
        resolve(nuevoPedido);
        });
    }
* */