import {NotificacionFactory} from "../factories/NotificacionFactory.js";
import {NotificacionRepository} from "../../repository/NotificacionRepository.js";
import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {UsuariosRepository} from "../../repository/UsuariosRepository.js";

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

        //this.notificacionRepository.agregarNotificacion(pedido.vendedor, notiVendedor);
        return this.notificacionRepository.agregar(notiVendedor);
    }
}

