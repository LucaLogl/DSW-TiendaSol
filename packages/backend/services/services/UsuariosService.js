import {UsuariosRepository} from "../../repository/UsuariosRepository.js";
import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {Usuario} from "../../domain/usuario/Usuario.js";
import {PedidosRepository} from "../../repository/PedidosRepository.js";
import {pedidosService} from "./PedidosService.js";

export class UsuariosService {

    constructor() {
        this.usuariosRepository = UsuariosRepository.instance();
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
        this._pedidosService = null;

    }

    crearUsuario(body) {
        const nuevoUser = new Usuario(
           body.nombre,
           body.email,
           body.telefono,
           body.tipo
        )
        return this.usuariosRepository.agregar(nuevoUser)
            .then(usuario => usuario );
    }

    obtenerPor(id) {
        return this.usuariosRepository.obtenerPorID(id);
    }

    existeUsuario(idUsuario) {
        return this.usuariosRepository.existe(idUsuario);
    }

    esTipoUsuario(idUsuario, rol) {
        const usuario = this.usuariosRepository.obtenerPorID(idUsuario);
        return usuario.tipo === rol;
    }

    obtenerPedidosDeUsuario(idUsuario) {
        return pedidosService.obtenerPedidosDeUsuario(idUsuario); //para evitar dependencia circular?
    }

}

