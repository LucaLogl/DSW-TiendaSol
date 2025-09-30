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

        this.notificacionRepository.agregar(notiComprador);
        this.notificacionRepository.agregar(notiVendedor);
    }

    notificarUsuarioCreacionPedido(pedido) {

        const notiVendedor = this.notificacionFactory.crearSegunPedido(pedido);
        const vendedor = UsuariosRepository.instance().obtenerPorID(pedido.vendedor.id); //TODO no hace falta

        this.notificacionRepository.agregarNotificacion(vendedor, notiVendedor);
        //this.notificacionRepository.agregar(notiVendedor);
    }
}

