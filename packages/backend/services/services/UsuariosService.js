import {UsuariosRepository} from "../../repository/UsuariosRepository.js";
import {Usuario} from "../../domain/usuario/Usuario.js";
import {NotificacionService} from "./NotificacionService.js";
import {ErrorNotFound} from "../../validation/errores/ErrorNotFound.js";
import {CompradorDTO} from "../../presentation/CompradorDTO.js";
import {CredencialesService} from "./CredencialesService.js";
import {DireccionEntrega} from "../../domain/pedido/DireccionEntrega.js";
import {Ubicacion} from "../../domain/ubicacion/Ubicacion.js";
import {VendedorDTO} from "../../presentation/VendedorDTO.js";


export class UsuariosService {

    constructor() {
        this.usuariosRepository = UsuariosRepository.instance();
        this.notificacionService = NotificacionService.instance();
        this._productosService = null;
        this._pedidosService = null;
        this.credencialesService = CredencialesService.instance();
    }
/*
    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }*/

    setPedidosService(pedidosService) {
        this._pedidosService = pedidosService;
    }

    setProductosService(productosService) {
        this._productosService = productosService;
    }

    get productosService() {
        if (!this._productosService) {
            // import dinámico o factory
            throw new Error("ProductosService no inicializado");
        }
        return this._productosService;
    }

    get pedidosService() {
        if (!this._pedidosService) {
            throw new Error("PedidosService no inicializado");
        }
        return this._pedidosService;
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
                    .then(() => this.usuarioToDTO(usuarioGuardado, usuarioGuardado.tipo));
            })
            .catch(error => {
                throw new Error('Error al crear el usuario: ' + error.message);
            });
    }

    obtenerPor(id) {
        return this.usuariosRepository.obtenerPorID(id).then(usuario => this.usuarioToDTO(usuario, usuario.tipo));
    }

    existeUsuario(idUsuario) {
        return this.usuariosRepository.existe(idUsuario)
            .then(existeUsuario => existeUsuario);
    }

    esTipoUsuario(idUsuario, rol) {
        return this.usuariosRepository.obtenerPorID(idUsuario)
            .then(usuario => usuario.tipo === rol);
    }

    obtenerPedidosDeUsuario(idUsuario, estado) {
        let estadoNormalizado = null;
        if (estado) {
            estadoNormalizado = estado.toUpperCase();
        }

        return this.pedidosService.obtenerPedidosDeUsuario(idUsuario, estadoNormalizado)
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
                const promesasDTOs = usuarios.map(u => this.usuarioToDTO(u, "VENDEDOR"));
                return Promise.all(promesasDTOs);
            });
    }

    usuarioToDTO(usuario, tipo) {
        if (tipo === "COMPRADOR") {
            return Promise.all([
                this.calcularPedidosUsuario(usuario._id),
                this.obtenerEmail(usuario._id)
            ])
                .then(([cantPedidosRealizados, email]) => {
                    return new CompradorDTO(usuario, cantPedidosRealizados, email);
                });
        } else {
            return Promise.all([
                this.calcularProductosActivosUsuario(usuario._id),
                this.calcularProductosVendidosUsuario(usuario._id),
                this.obtenerEmail(usuario._id)
            ]).then(([cantProdsActivos, cantProdsVendidos, email]) => {
                return new VendedorDTO(usuario, cantProdsActivos, cantProdsVendidos, email);
            });
        }
    }


    calcularProductosActivosUsuario(idUsuario) {
        return this.productosService.contarProductosActivosPor(idUsuario)
            .then(cantidad => cantidad);
    }

    calcularProductosVendidosUsuario(idUsuario) {
        return this.productosService.contarProductosVendidosPor(idUsuario)
            .then(cantidad => cantidad);
    }

    calcularPedidosUsuario(idUsuario){
        return this.pedidosService.contarPedidosUsuario(idUsuario)
            .then(cantidad => cantidad);
    }

    obtenerEmail(idUsuario) {
        return this.credencialesService.obtenerEmailPorIdUsuario(idUsuario);
    }

    obtenerTodos(tipoUsuario) {
        return this.usuariosRepository.obtenerTodos(tipoUsuario)
            .then(usuarios => {
                if (!usuarios || usuarios.length === 0) {
                    throw new ErrorNotFound('No se encontraron usuarios.');
                }

                const promesasDTOs = usuarios.map(u => this.usuarioToDTO(u, tipoUsuario));
                return Promise.all(promesasDTOs);
            });
    }

    cambiarDireccion (idUsuario, nuevaDireccion) {
        const nuevaUbic = new Ubicacion(
            nuevaDireccion.ubicacion.ciudad,
            nuevaDireccion.ubicacion.provincia,
            nuevaDireccion.ubicacion.pais
        );
        const nuevaDireccionEntrega = new DireccionEntrega(
            nuevaDireccion.calle,
            nuevaDireccion.altura,
            nuevaDireccion.codigoPostal,
            nuevaUbic,
            nuevaDireccion.descripcion
        );

        return this.usuariosRepository.actualizarDireccion(idUsuario, nuevaDireccionEntrega)
            .then(usuarioActualizado => this.usuarioToDTO(usuarioActualizado, usuarioActualizado.tipo));
    }


}


