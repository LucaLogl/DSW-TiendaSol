import { ErrorNotFound } from "./errores/ErrorNotFound.js";
import { ErrorNotPermitted } from "./errores/ErrorNotPermitted.js";
import { PedidosService } from "../services/PedidosService.js";
import { UsuariosService } from "../services/UsuariosService.js";
import * as z from "zod";
import {ProductosService} from "../services/ProductosService";
import {TipoUsuario} from "../domain/usuario/TipoUsuario.js"

export class Validator {

    constructor() {
        if (Validator.instance) {
            return Validator.instance;
        }
        Validator.instance = this;
    }

    checkBodyCambioEstadoPedido(idPedido, idUsuario, nuevoEstado) {

        this.validarPedido(idPedido);
        this.validarUsuario(idUsuario);
        this.esPedidoDe(idPedido, idUsuario);

        if(!UsuariosService.constructor().tienePermiso(nuevoEstado, idUsuario)) {
            throw new ErrorNotPermitted("WARNING: Usuario no tiene permiso para setear el estado ${nuevoEstado} en el pedido.");
        }

        if(!PedidosService.constructor().puedePasarAEstado(idPedido, nuevoEstado)) {
            throw new ErrorNotPermitted("WARNING: Pedido no puede pasar al estado ${nuevoEstado}.");
        }

    }

    checkBodyCrearPedido(data){

        this.validarUsuario(data.comprador);
        this.validarUsuario(data.vendedor);

        for(const item of data.items) {
            this.validarProducto(item);
        }

        // validar stock antes de crear el pedido. Sino puede llevar a inconsistencias, por ej, si hay stock del primer prod y no del segundo, vos redujiste el del primero pero después lanzas uyn error y no creas el pedido. Eso va a hacer que reduzcas el stock de un producto que al final no vendiste.
        // moneda exista
        // chequear direccion
    }

    checkObtenerPedidosUsuario(idUsuario) {

        this.validarUsuario(idUsuario);

        if(!UsuariosService.constructor().esTipoUsuario(idUsuario, TipoUsuario.COMPRADOR)) {
            throw new ErrorNotPermitted("ERROR: No tiene permiso para consultar el historial de pedidos.")
        }
    }

    checkBodyBuscarPedido(idPedido, idUsuario) {
        this.validarPedido(idPedido, idUsuario);
        this.validarUsuario(idUsuario);
        this.esPedidoDe(idPedido, idUsuario);

    }

    esPedidoDe(idPedido, idUsuario) {
        if(!PedidosService.constructor().esPedidoDe(idPedido, idUsuario)) {
            throw new ErrorNotPermitted("ERROR: No tiene permiso para consultar este pedido.");
        }
    }

    validarUsuario(data){
        if(!UsuariosService.constructor().existeUsuario(data)) {
            throw new ErrorNotFound(`ERROR: No se encontró el usuario.`);
        }
    }

    validarProducto(item){
        if (!ProductosService.constructor().existeProducto(item.producto)) {
            throw new ErrorNotFound("ERROR: No se encontró el item con id " + item.id );
        }
    }

    validarPedido(idPedido) {

        if(!PedidosService.constructor().existePedido(idPedido)) {
            throw new ErrorNotFound("ERROR: No se encontro el pedido.");
        }
    }
}

