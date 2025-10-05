import {UsuariosRepository} from "../../repository/UsuariosRepository.js";
import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {Usuario} from "../../domain/usuario/Usuario.js";
import {PedidosRepository} from "../../repository/PedidosRepository.js";
import {pedidosService} from "./PedidosService.js";
import {notificacionService} from "./NotificacionService.js";

export class UsuariosService {

    constructor() {
        this.usuariosRepository = UsuariosRepository.instance();
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;

    }

    crearUsuario(body) {
        const nuevoUser = new Usuario(body)
        return this.usuariosRepository.agregar(nuevoUser)
            .then(usuario => usuario );
    }

    obtenerPor(id) {
        return this.usuariosRepository.obtenerPorID(id).then(usuario => usuario);
    }


    existeUsuario(idUsuario) {
        return this.usuariosRepository.existe(idUsuario)
            .then(existeUsuario => existeUsuario);
    }

    esTipoUsuario(idUsuario, rol) {
        return this.usuariosRepository.obtenerPorID(idUsuario)
            .then(usuario => usuario.tipo === rol);
    }

    obtenerPedidosDeUsuario(idUsuario) {
        return pedidosService.obtenerPedidosDeUsuario(idUsuario)
            .then(pedidos => pedidos);
    }

    obtenerNotisUsuario(idUsuario, estadoLeida) {
        return notificacionService.obtenerNotisUsuario(idUsuario, estadoLeida);
    }

}

