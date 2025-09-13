import {UsuariosRepository} from "../repository/UsuariosRepository";
import {id} from "zod/v4/locales";

import {UsuariosRepository} from "../repository/UsuariosRepository";
import {ProductosRepository} from "../repository/ProductosRepository";
import {Usuario} from "../domain/usuario/Usuario";
import {email} from "zod";



export class UsuariosService {

    constructor() {
        if (UsuariosService.instance) {
            return UsuariosService.instance;
        }
        this.permisosXUsuario = new Map();
        UsuariosService.instance = this;
        this.proximoId = 0;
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
        return UsuariosRepository.constructor().obtenerPorID(id);
    }

    tienePermiso(estado, idUsuario) {
        const usuario = UsuariosService.constructor().obtenerPor(idUsuario);
        const permisos = this.permisosXUsuario.get(usuario.tipo);
        if (!permisos) return false;
        return permisos.includes(estado);
    }

    existeUsuario(idUsuario) {
        return UsuariosRepository.constructor().existeUsuario(idUsuario);
    }

    esTipoUsuario(idUsuario, rol) {
        return UsuariosRepository.constructor().validarRol(idUsuario, rol);
    }

}

