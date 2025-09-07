import {Notificacion} from "../domain/Notificacion";

export class NotificacionFactory {

    constructor() {
        if (NotificacionFactory.instance) {
            return NotificacionFactory.instance;
        }
        NotificacionFactory.instance = this;
    }

    crearSegunEstadoPedido(pedido, destinatario, estado) {
        const mensaje = `El pedido ${pedido.id} cambio al estado ${estado}`

        return new Notificacion(pedido.id, destinatario, mensaje);
    }

    crearSegunPedido(pedido) {
    }
}

