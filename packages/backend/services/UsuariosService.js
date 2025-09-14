import {UsuariosRepository} from "../repository/UsuariosRepository.js";
import {ProductosRepository} from "../repository/ProductosRepository.js";
import {Usuario} from "../domain/usuario/Usuario.js";

export class UsuariosService {

    constructor() {
        if (UsuariosService.instance) {
            return UsuariosService.instance;
        }
        this.permisosXUsuario = new Map();
        UsuariosService.instance = this;
        this.proximoId = 0;
        this.usuariosRepository = new UsuariosRepository;
    }

    crearUsuario(body) {
        return new Usuario(
           this.proximoId++,
           body.nombre,
           body.email,
           body.telefono,
           body.tipo
        )
    }

    obtenerPor(id) {
        return this.usuariosRepository.obtenerPorID(id);
    }

    /*tienePermiso(estado, idUsuario) {
        const usuario = this.obtenerPor(idUsuario);
        const permisos = this.permisosXUsuario.get(usuario.tipo);
        if (!permisos) return false;
        return permisos.includes(estado);
    }*/
    tienePermiso(estado, idUsuario){return true;}

    existeUsuario(idUsuario) {
        return this.usuariosRepository.existeUsuario(idUsuario);
    }

    esTipoUsuario(idUsuario, rol) {
        const usuario = this.usuariosRepository.obtenerPorID(idUsuario);
        return usuario.tipo === rol;
    }

}

