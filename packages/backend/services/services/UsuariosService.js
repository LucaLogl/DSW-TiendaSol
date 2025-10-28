import {UsuariosRepository} from "../../repository/UsuariosRepository.js";
import {Usuario} from "../../domain/usuario/Usuario.js";
import {PedidosService} from "./PedidosService.js";
import {NotificacionService} from "./NotificacionService.js";
import {ProductosService} from "./ProductosService.js";
import {ErrorNotFound} from "../../validation/errores/ErrorNotFound.js";

export class UsuariosService {

    constructor() {
        this.usuariosRepository = UsuariosRepository.instance();
        this.notificacionService = NotificacionService.instance();
        this.productosService = ProductosService.instance();
        this.pedidosService = PedidosService.instance();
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
        return this.pedidosService.obtenerPedidosDeUsuario(idUsuario)
            .then(pedidos => pedidos);
    }

    obtenerNotisUsuario(idUsuario, estadoLeida) {
        return this.notificacionService.obtenerNotisUsuario(idUsuario, estadoLeida);
    }

    obtenerPorVendedor(filtros, pageNumber, sizeNumber, sort){
        return this.productosService.obtenerPorVendedor(filtros, pageNumber, sizeNumber, sort);
    }

    obtenerPorNombre(nombre) {
        return this.usuariosRepository.obtenerVendedoresPorNombre(nombre)
            .then(usuarios => {
                if (!usuarios || usuarios.length === 0) {
                    throw new ErrorNotFound('No se encontraron vendedores con el nombre proporcionado.');
                }
                return usuarios;
            });
    }

    obtenerUsuario(idUsuario) {
        return this.usuariosRepository.obtenerPorID(idUsuario)
            .then(usuario => {
                if (!usuario) {
                    throw new ErrorNotFound('Usuario no encontrado.');
                }
                return usuario;
            });
    }

}

export const usuariosService = UsuariosService.instance();

