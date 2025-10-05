import {NotificacionFactory} from "../factories/NotificacionFactory.js";
import {NotificacionRepository} from "../../repository/NotificacionRepository.js";
import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {UsuariosRepository} from "../../repository/UsuariosRepository.js";
import {NotificacionDTO} from "../../presentation/NotificacionDTO.js";

export class NotificacionService {

    constructor() {

        this.notificacionRepository = NotificacionRepository.instance();
        this.notificacionFactory = NotificacionFactory.instance();
    }

    static instance() {
        this._singleton ||= new this();
        return this._singleton;
    }

    notificarUsuarioPorCambioEstado(pedido, nuevoEstado) {

        const notiComprador = this.notificacionFactory.crearSegunEstadoPedido(pedido, pedido.comprador, nuevoEstado);
        const notiVendedor = this.notificacionFactory.crearSegunEstadoPedido(pedido, pedido.vendedor, nuevoEstado);

        return Promise.all([
            this.notificacionRepository.agregar(notiComprador),
            this.notificacionRepository.agregar(notiVendedor)
        ]);
    }

    notificarUsuarioCreacionPedido(pedidoModel) {

        const notiVendedor = this.notificacionFactory.crearSegunPedido(pedidoModel);
        return this.notificacionRepository.agregar(notiVendedor);
    }

    existeNoti(idNoti) {
        return this.notificacionRepository.existe(idNoti);
    }

    marcarComoLeida(idNoti) {
        return this.notificacionRepository.obtenerPorID(idNoti)
            .then(noti => {
                noti.marcarComoLeida();
                return this.notificacionRepository.actualizar(noti);
            })
            .then(notiActualizada => new NotificacionDTO(notiActualizada));
    }

    obtenerNotisUsuario(idUsuario, estadoLeida) {
        return this.notificacionRepository.obtenerNotisUsuario(idUsuario, estadoLeida)
            .then(notificaciones => notificaciones.map(n => new NotificacionDTO(n)));
    }

}

export const notificacionService = NotificacionService.instance();

