
export class NotificacionFactory {

    constructor() {
        if (NotificacionFactory.instance) {
            return NotificacionFactory.instance;
        }
        NotificacionFactory.instance = this;
    }

    crearSegunEstadoPedido(pedido, estado) {
    }

    crearSegunPedido(pedido) {
    }
}

