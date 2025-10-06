import {Notificacion} from "../../domain/Notificacion.js";
import {Usuario} from "../../domain/usuario/Usuario.js";

export class NotificacionFactory {

    constructor() {}

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    crearSegunEstadoPedido(pedido, destinatario, estado) {
        const mensaje = `El pedido ${pedido.id} cambio al estado ${estado}`

        return new Notificacion(pedido._id, destinatario, mensaje);
    }

    crearSegunPedido(pedido) {

        const productos = pedido.items.map(item => `${item.producto.nombre}`).join(", ");

        const mensaje = `El pedido fue realizado por el comprador ${pedido.comprador.id} - ${pedido.comprador.nombre}. \n` +
            `Incluye: ${productos}. \n` +
            `Total: $${pedido.total}. \n` +
            `Dirección de entrega: ${pedido.direccionEntrega.calle} ${pedido.direccionEntrega.altura}, ${pedido.direccionEntrega.codigoPostal}. \n` +
            [
                pedido.direccionEntrega.ubicacion.ubicacionMapa.ciudad,
                pedido.direccionEntrega.ubicacion.ubicacionMapa.provincia,
                pedido.direccionEntrega.ubicacion.ubicacionMapa.pais
            ].filter(Boolean).join(', ');

        return new Notificacion(pedido._id, pedido.vendedor.id, mensaje);

    }
}

