import {UsuariosRepository} from "../repository/UsuariosRepository";
import {id} from "zod/v4/locales";

import {UsuariosRepository} from "../repository/UsuariosRepository";
import {ProductosRepository} from "../repository/ProductosRepository";



export class UsuariosService {

    constructor() {
        if (UsuariosService.instance) {
            return UsuariosService.instance;
        }
        this.permisosXUsuario = new Map();
        UsuariosService.instance = this;
    }

    crearUsuario(body) {
    }

    obtenerPor(id) {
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


}

