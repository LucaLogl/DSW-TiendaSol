import { ErrorNotFound } from "./errores/ErrorNotFound.js";
import { ErrorNotPermitted } from "./errores/ErrorNotPermitted.js";
import { PedidosService } from "../services/PedidosService.js";
import { UsuariosService } from "../services/UsuariosService.js";
import {ProductosService} from "../services/ProductosService.js";
import {TipoUsuario} from "../domain/usuario/TipoUsuario.js";
import * as z from "zod";

export class Validator {

    constructor() {
        if (Validator.instance) {
            return Validator.instance;
        }
        Validator.instance = this;
        this.usuariosService = new UsuariosService();
        this.pedidosService = new PedidosService();
        this.productosService = new ProductosService();
    }

    checkBodyCambioEstadoPedido(idPedido, idUsuario, nuevoEstado) {

        this.validarPedido(idPedido);
        this.validarUsuario(idUsuario);
        this.esPedidoDe(idPedido, idUsuario);

        if(!this.usuariosService.tienePermiso(nuevoEstado, idUsuario)) {
            throw new ErrorNotPermitted("WARNING: Usuario no tiene permiso para setear el estado ${nuevoEstado} en el pedido.");
        }

        if(!this.pedidosService.puedePasarAEstado(idPedido, nuevoEstado)) {
            throw new ErrorNotPermitted("WARNING: Pedido no puede pasar al estado ${nuevoEstado}.");
        }

    }

    checkBodyCrearPedido(data){

        this.validarUsuario(data.comprador);
        this.validarUsuario(data.vendedor);

        for(const item of data.items) {
            this.validarProducto(item);
        }

        }

    checkObtenerPedidosUsuario(idUsuario) {

        this.validarUsuario(idUsuario);

        if(!this.usuariosService.esTipoUsuario(idUsuario, TipoUsuario.COMPRADOR)) {
            throw new ErrorNotPermitted("ERROR: No tiene permiso para consultar el historial de pedidos.")
        }
    }

    checkBodyBuscarPedido(idPedido, idUsuario) {
        this.validarPedido(idPedido, idUsuario);
        this.validarUsuario(idUsuario);
        this.esPedidoDe(idPedido, idUsuario);

    }

    esPedidoDe(idPedido, idUsuario) {
        if(!this.pedidosService.esPedidoDe(idPedido, idUsuario)) {
            throw new ErrorNotPermitted("ERROR: No tiene permiso para consultar este pedido.");
        }
    }

    validarUsuario(data){
        if(!this.usuariosService.existeUsuario(data)) {
            throw new ErrorNotFound(`ERROR: No se encontró el usuario.`);
        }
    }

    validarProducto(item){
        if (!this.productosService.existeProducto(item.producto)) {
            throw new ErrorNotFound("ERROR: No se encontró el producto con id " + item.producto );
        }
    }

    validarPedido(idPedido) {

        if(!this.pedidosService.existePedido(idPedido)) {
            throw new ErrorNotFound("ERROR: No se encontro el pedido.");
        }
    }
}

