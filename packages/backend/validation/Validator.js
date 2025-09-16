import { ErrorNotFound } from "./errores/ErrorNotFound.js";
import { ErrorForbidden } from "./errores/ErrorForbidden.js";
import { PedidosService } from "../services/services/PedidosService.js";
import { UsuariosService } from "../services/services/UsuariosService.js";
import {ProductosService} from "../services/services/ProductosService.js";
import {TipoUsuario} from "../domain/usuario/TipoUsuario.js";
import * as z from "zod";
import {EstadoPedidosService} from "../services/services/EstadoPedidosService.js";

export class Validator {

    constructor() {
        if (Validator.instance) {
            return Validator.instance;
        }
        Validator.instance = this;
        this.usuariosService = new UsuariosService();
        this.pedidosService = new PedidosService();
        this.productosService = new ProductosService();
        this.estadoPedidosService = new EstadoPedidosService();
    }

    checkBodyCambioEstadoPedido(idPedido, idUsuario, nuevoEstado) {

        this.validarPedido(idPedido);
        this.validarUsuario(idUsuario);
        this.esPedidoDe(idPedido, idUsuario);

        const usuario = this.conseguirUsuario(idUsuario);

        if(!this.estadoPedidosService.tienePermiso(usuario.tipo, nuevoEstado)) {
            throw new ErrorForbidden(`WARNING: Usuario no tiene permiso para setear el estado ${nuevoEstado} en el pedido.`);
        }

        if(!this.pedidosService.puedePasarAEstado(idPedido, nuevoEstado)) {
            throw new ErrorForbidden(`WARNING: Pedido no puede pasar al estado ${nuevoEstado}.`);
        }

    }

    checkBodyCrearPedido(data){

        this.validarUsuario(Number(data.comprador));
        this.validarUsuario(Number(data.vendedor));

        for(const item of data.items) {
            this.validarProducto(item);
        }
    }

    checkObtenerPedidosUsuario(idUsuario) {

        this.validarUsuario(idUsuario);

        if(!this.usuariosService.esTipoUsuario(idUsuario, TipoUsuario.COMPRADOR)) {
            throw new ErrorForbidden("ERROR: No tiene permiso para consultar el historial de pedidos.")
        }
    }

    checkBodyBuscarPedido(idPedido, idUsuario) {
        this.validarPedido(idPedido, idUsuario);
        this.validarUsuario(idUsuario);
        this.esPedidoDe(idPedido, idUsuario);

    }

    checkBodyCrearProducto(idVendedor){
        this.validarUsuario(idVendedor);
        //this.validarExistenciaProducto(data.nombre/data.titulo);

        if(!this.usuariosService.esTipoUsuario(idVendedor, TipoUsuario.VENDEDOR)) {
            throw new ErrorForbidden("ERROR: No tiene permiso para crear un producto.");
        }
    }

    conseguirUsuario(idUsuario) {
        return this.usuariosService.obtenerPor(idUsuario);
    }

    esPedidoDe(idPedido, idUsuario) {
        if(!this.pedidosService.esPedidoDe(idPedido, idUsuario)) {
            throw new ErrorForbidden("ERROR: No tiene permiso para consultar este pedido.");
        }
    }

    validarUsuario(data){
        if(!this.usuariosService.existeUsuario(data)) {
            throw new ErrorNotFound(`ERROR: No se encontró el usuario.`);
        }
    }

    validarProducto(item){
        if (!this.productosService.existeProducto(Number(item.producto))) {
            throw new ErrorNotFound("ERROR: No se encontró el producto con id " + item.producto );
        }
    }

    validarPedido(idPedido) {
        if(!this.pedidosService.existePedido(idPedido)) {
            throw new ErrorNotFound("ERROR: No se encontro el pedido.");
        }
    }
}

