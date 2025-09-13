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
        // TODO
        /*
        * Cada vez que se realice un pedido, es necesario enviarle una notificación al Vendedor, donde se le indique quién
        * realizó el pedido, qué productos incluye, el total del mismo y dirección de entrega.
        * */
    }
}

