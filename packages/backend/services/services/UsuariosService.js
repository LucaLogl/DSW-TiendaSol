import {UsuariosRepository} from "../../repository/UsuariosRepository.js";
import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {Usuario} from "../../domain/usuario/Usuario.js";

export class UsuariosService {

    constructor() {
        if (UsuariosService.instance) {
            return UsuariosService.instance;
        }
        UsuariosService.instance = this;
        this.proximoId = 0;
        this.usuariosRepository = new UsuariosRepository;
    }

    crearUsuario(body) {
        const nuevoUser = new Usuario(
           this.proximoId++,
           body.nombre,
           body.email,
           body.telefono,
           body.tipo
        )
        this.usuariosRepository.agregarUsuario(nuevoUser);
        return nuevoUser;
    }

    obtenerPor(id) {
        return this.usuariosRepository.obtenerPorID(id);
    }

    existeUsuario(idUsuario) {
        return this.usuariosRepository.existeUsuario(idUsuario);
    }

    esTipoUsuario(idUsuario, rol) {
        const usuario = this.usuariosRepository.obtenerPorID(idUsuario);
        return usuario.tipo === rol;
    }

}

