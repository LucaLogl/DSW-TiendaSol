import {UsuariosRepository} from "../repository/UsuariosRepository";

const {ProductosRepository} = require("../repository/ProductosRepository");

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

    tienePermiso(estado, usuario) {
    }

    existeUsuario(id) {
        return UsuariosRepository.constructor().existeUsuario(id);
    }
}

