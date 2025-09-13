import { ErrorNotFound } from "./errores/ErrorNotFound.js";
import { ErrorNotPermitted } from "./errores/ErrorNotPermitted.js";
import { PedidosService } from "../services/PedidosService.js";
import { UsuariosService } from "../services/UsuariosService.js";
import * as z from "zod";
import {ProductosService} from "../services/ProductosService";

export class Validator {

    constructor() {
        if (Validator.instance) {
            return Validator.instance;
        }
        Validator.instance = this;
    }

    checkBodyCambioEstadoPedido(idPedido, idUsuario, nuevoEstado) {

        if(!PedidosService.constructor().existePedido(idPedido)) {
            throw new ErrorNotFound(404, "ERROR: No se encontro el pedido.");
        }

        if(!UsuariosService.constructor().existeUsuario(idUsuario)) {
            throw new ErrorNotFound(404, "ERROR: No se encontro el usuario.");
        }

        if(!UsuariosService.constructor().tienePermiso(nuevoEstado, idUsuario)) {
            throw new ErrorNotPermitted(403, "WARNING: Usuario no tiene permiso para setear el estado ${nuevoEstado} en el pedido.");
        }

        if(!PedidosService.constructor().puedePasarAEstado(idPedido, nuevoEstado)) {
            throw new ErrorNotPermitted(403, "WARNING: Pedido no puede pasar al estado solicitado.");
        }


    }

    checkBodyCrearPedido(res, data){

        if(!UsuariosService.constructor().existeUsuario(data.comprador)) {
            throw new ErrorNotFound(404, "ERROR: No se encontro el comprador.");
        }

        if(!UsuariosService.constructor().existeUsuario(data.vendedor)) {
            throw new ErrorNotFound(404, "ERROR: No se encontro el vendedor.");
        }

        for(const item of data.items) {
            if (!ProductosService.constructor().existeProducto(item.producto)) {
                throw new ErrorNotFound(404, "ERROR: No se encontro el producto con id " + item.id );
            }
        }
    }
}

