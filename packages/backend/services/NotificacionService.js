import {NotificacionFactory} from "./NotificacionFactory";
import {NotificacionRepository} from "../repository/NotificacionRepository";

const {ProductosRepository} = require("../repository/ProductosRepository");

export class NotificacionService {

    constructor() {
        if (NotificacionService.instance) {
            return NotificacionService.instance;
        }
        NotificacionService.instance = this;
    }

    notificarUsuarioPorCambioEstado(pedido, nuevoEstado) {

        const notiComprador = NotificacionFactory.constructor().crearSegunEstadoPedido(pedido, pedido.comprador, nuevoEstado);
        const notiVendedor = NotificacionFactory.constructor().crearSegunEstadoPedido(pedido, pedido.vendedor, nuevoEstado);
        
        NotificacionRepository.constructor().agregarNotificacion(notiComprador);
        NotificacionRepository.constructor().agregarNotificacion(notiVendedor);
    }
}

