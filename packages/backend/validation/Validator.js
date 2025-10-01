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

        this.usuariosService = UsuariosService.instance();
        this.pedidosService = PedidosService.instance();
        this.productosService = ProductosService.instance();
    }

    static instance() {
        this._singleton ||= new this();
        return this._singleton;
    }

    checkBodyCambioEstadoPedido(idPedido, idUsuario, nuevoEstado) {

        return this.validarPedido(idPedido).then(() => {
            return this.validarUsuario(idUsuario);
        })
            .then(() => {
                return this.pedidosService.puedePasarAEstado(idPedido, nuevoEstado);
            })
            .then(existe => {
                if(!existe) {
                    throw new ErrorForbidden(`WARNING: Pedido no puede pasar al estado ${nuevoEstado}.`);
                }
            });
    }

    checkBodyCrearPedido(data){
        return Promise.all([
            this.validarUsuario(data.comprador),
            this.validarUsuario(data.vendedor),
            ...data.items.map(item => this.validarProducto(item))
        ]);
    }

    checkObtenerPedidosUsuario(idUsuario) {

        return this.validarUsuario(idUsuario)
            .then(() => {
                return this.usuariosService.esTipoUsuario(idUsuario, TipoUsuario.COMPRADOR);
            })
            .then(esComprador => {
                if (!esComprador) {
                    throw new ErrorForbidden("ERROR: No tiene permiso para consultar el historial de pedidos.");
                }
            });
    }

    checkBodyBuscarPedido(idPedido) {
        this.validarPedido(idPedido);
    }

    checkBodyCrearProducto(idVendedor){
        return this.validarUsuario(idVendedor)
            .then(() => {
                return this.usuariosService.esTipoUsuario(idVendedor, TipoUsuario.VENDEDOR);
            })
            .then(esVendedor => {
                if (!esVendedor) {
                    throw new ErrorForbidden("ERROR: No tiene permiso para crear un producto.");
                }
            });
    }

    conseguirUsuario(idUsuario) {
        return this.usuariosService.obtenerPor(idUsuario);
    }



    validarUsuario(data){
        return this.usuariosService.existeUsuario(data)
            .then(existe => {
                if(!existe) {throw new ErrorNotFound(`ERROR: No se encontró el usuario.`);}
        });
    }

    validarProducto(item){
        return this .productosService.existeProducto(item.producto)
            .then(existe => {
                if(!existe) {throw new ErrorNotFound("ERROR: No se encontró el producto con id " + item.producto );}
            });
    }


    validarPedido(idPedido) {
        return this.pedidosService.existePedido(idPedido)
            .then(existe => {
                if(!existe) {throw new ErrorNotFound("ERROR: No se encontro el pedido.");}
            })

    }
}

