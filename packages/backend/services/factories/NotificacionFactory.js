import {Notificacion} from "../../domain/Notificacion.js";

export class NotificacionFactory {

    constructor() {
        if (NotificacionFactory.instance) {
            return NotificacionFactory.instance;
        }
        NotificacionFactory.instance = this;
        this.contadorID = 0;
    }

    crearSegunEstadoPedido(pedido, destinatario, estado) {
        const mensaje = `El pedido ${pedido.id} cambio al estado ${estado}`

        return new Notificacion(this.contadorID++, pedido.id, destinatario, mensaje);
    }

    crearSegunPedido(pedido) {

        const productos = pedido.items.map(item => `${item.producto.nombre}`).join(", ");

        const mensaje = `El pedido fue realizado por el comprador ${pedido.comprador.id} - ${pedido.comprador.nombre}. \n ` +
            `Incluye: ${productos}. \n` +
            `Total: $${pedido.total}. \n` +
            `Dirección de entrega: ${pedido.direccionEntrega}. \n`;

        return new Notificacion(this.contadorID++, pedido.id, pedido.vendedor, mensaje);

    }
}

