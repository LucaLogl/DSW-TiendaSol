import {UsuariosRepository} from "../../repository/UsuariosRepository.js";
import {Usuario} from "../../domain/usuario/Usuario.js";
import {PedidosService} from "./PedidosService.js";
import {NotificacionService} from "./NotificacionService.js";
import {ProductosService} from "./ProductosService.js";
import {ErrorNotFound} from "../../validation/errores/ErrorNotFound.js";
import {UsuarioDTO} from "../../presentation/UsuarioDTO.js";
import {CredencialesService} from "./CredencialesService.js";
import {CredencialesRepository} from "../../repository/CredencialesRepository.js";
import {DireccionEntrega} from "../../domain/pedido/DireccionEntrega.js";
import {Ubicacion} from "../../domain/ubicacion/Ubicacion.js";


export class UsuariosService {

    constructor() {
        this.usuariosRepository = UsuariosRepository.instance();
        this.notificacionService = NotificacionService.instance();
        this.productosService = ProductosService.instance();
        this.pedidosService = PedidosService.instance();
        this.credencialesService = CredencialesService.instance();
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;

    }

    crearUsuario(data) {
        const nuevaUbic = new Ubicacion(
            data.direccion.ubicacion.ciudad,
            data.direccion.ubicacion.provincia,
            data.direccion.ubicacion.pais
        );
        const nuevaDireccionEntrega = new DireccionEntrega(
            data.direccion.calle,
            data.direccion.altura,
            data.direccion.codigoPostal,
            nuevaUbic,
            data.direccion.descripcion
        );
        const nuevoUser = new Usuario({
            nombre: data.nombre,
            telefono: data.telefono,
            tipo: data.tipo,
            direccion: nuevaDireccionEntrega,
            imagenPerfil: data.imagenPerfil
        });

        return this.usuariosRepository.agregar(nuevoUser)
            .then(usuarioGuardado => {
                return this.credencialesService.createCredentials(data.credenciales, usuarioGuardado._id)
                    .then(credencial => this.credencialesService.agregarCredencial(credencial))
                    .then(() => this.usuarioToDTO(usuarioGuardado));
            })
            .catch(error => {
                throw new Error('Error al crear el usuario: ' + error.message);
            });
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

    usuarioToDTO(usuario) {
        return Promise.all([
                    this.calcularProductosActivosUsuario(usuario._id),
                    this.calcularProductosVendidosUsuario(usuario._id),
                ]).then(([cantProdsActivos, cantProdsVendidos]) => {

                    return new UsuarioDTO(usuario, cantProdsActivos, cantProdsVendidos);
                });

    }


    calcularProductosActivosUsuario(idUsuario) {
        return this.productosService.contarProductosActivosPor(idUsuario)
            .then(cantidad => cantidad);
    }

    calcularProductosVendidosUsuario(idUsuario) {
        return this.productosService.contarProductosVendidosPor(idUsuario)
            .then(cantidad => cantidad);
    }

    obtenerTodos(tipoUsuario) {
        return this.usuariosRepository.obtenerTodos(tipoUsuario)
            .then(usuarios => {
                if (!usuarios || usuarios.length === 0) {
                    throw new ErrorNotFound('No se encontraron usuarios.');
                }
                return Promise.all(usuarios.map(usuario =>
                    Promise.all([
                        this.calcularProductosActivosUsuario(usuario._id),
                        this.calcularProductosVendidosUsuario(usuario._id)
                    ]).then(([cantProdsActivos, cantProdsVendidos]) =>
                        new UsuarioDTO(usuario, cantProdsActivos, cantProdsVendidos)
                    )
                ));
            });
    }



}

export const usuariosService = UsuariosService.instance();

