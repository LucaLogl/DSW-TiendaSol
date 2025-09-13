import {NotificacionFactory} from "./NotificacionFactory.js";
import {NotificacionRepository} from "../repository/NotificacionRepository.js";
import {ProductosRepository} from "../repository/ProductosRepository.js";

export class NotificacionService {

    constructor() {
        if (NotificacionService.instance) {
            return NotificacionService.instance;
        }
        NotificacionService.instance = this;
        this.notificacionRepository = new NotificacionRepository();
    }

    notificarUsuarioPorCambioEstado(pedido, nuevoEstado) {

        const notiComprador = NotificacionFactory.constructor().crearSegunEstadoPedido(pedido, pedido.comprador, nuevoEstado);
        const notiVendedor = NotificacionFactory.constructor().crearSegunEstadoPedido(pedido, pedido.vendedor, nuevoEstado);

        this.notificacionRepository.agregarNotificacion(notiComprador);
        this.notificacionRepository.agregarNotificacion(notiVendedor);
    }

    notificarUsuarioCreacionPedido(pedido) {

        const notiVendedor = NotificacionFactory.constructor().crearSegunPedido(pedido);

        this.notificacionRepository.agregarNotificacion(notiVendedor);
    }
}

