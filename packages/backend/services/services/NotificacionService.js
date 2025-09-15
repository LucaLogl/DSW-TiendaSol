import {NotificacionFactory} from "../factories/NotificacionFactory.js";
import {NotificacionRepository} from "../../repository/NotificacionRepository.js";
import {ProductosRepository} from "../../repository/ProductosRepository.js";

export class NotificacionService {

    constructor() {
        if (NotificacionService.instance) {
            return NotificacionService.instance;
        }
        NotificacionService.instance = this;
        this.notificacionRepository = new NotificacionRepository();
        this.notificacionFactory = new NotificacionFactory();
    }

    notificarUsuarioPorCambioEstado(pedido, nuevoEstado) {

        const notiComprador = this.notificacionFactory.crearSegunEstadoPedido(pedido, pedido.comprador, nuevoEstado);
        const notiVendedor = this.notificacionFactory.crearSegunEstadoPedido(pedido, pedido.vendedor, nuevoEstado);

        this.notificacionRepository.agregarNotificacion(notiComprador);
        this.notificacionRepository.agregarNotificacion(notiVendedor);
    }

    notificarUsuarioCreacionPedido(pedido) {

        const notiVendedor = this.notificacionFactory.crearSegunPedido(pedido);

        this.notificacionRepository.agregarNotificacion(notiVendedor);
    }
}

