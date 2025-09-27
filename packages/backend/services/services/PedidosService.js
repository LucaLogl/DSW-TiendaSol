
import {PedidosRepository} from "../../repository/PedidosRepository.js";
import {EstadoPedidosService} from "./EstadoPedidosService.js";
import {CambioEstadoPedido} from "../../domain/pedido/CambioEstadoPedido.js";
import {UsuariosService} from "./UsuariosService.js";
import {ErrorConflict} from "../../validation/errores/ErrorConflict.js";
import {PedidosFactory} from "../factories/PedidosFactory.js";


export class PedidosService {

    constructor() {

        this.pedidosRepository = PedidosRepository.instance();
        this.estadoPedidosService = EstadoPedidosService.instance();
        this.usuariosService = UsuariosService.instance();
        this.pedidosFactory = PedidosFactory.instance();
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    // ---------------------- Principales

    crearPedido(body) {
        const comprador = this.obtenerUsuario(body.comprador);
        const vendedor = this.obtenerUsuario(body.vendedor);
        const itemsPedido = this.pedidosFactory.crearItems(body.items);


        this.validarItems(itemsPedido);

        return this.pedidosFactory.crearDireccionEntrega(body.direccionEntrega)
            .then(direccionEntrega => {
                const nuevoPedido = this.pedidosFactory.instanciarPedido({
                    comprador: comprador,
                    vendedor: vendedor,
                    items: itemsPedido,
                    total: body.total,
                    moneda: body.moneda,
                    direccionEntrega: direccionEntrega
                });

                this.pedidosRepository.agregar(nuevoPedido);

                return nuevoPedido;
            });
    }

    obtenerPedidoPorID(id) {
        return this.pedidosRepository.obtenerPorID(id);
    }

    actualizarEstado(idPedido, nuevoEstado, idUsuario, motivo) {
        const pedido = this.obtenerPedidoPorID(idPedido);
        const usuario = this.obtenerUsuario(idUsuario);

        const estadoNuevo = this.estadoPedidosService.obtenerEstadoPedido(nuevoEstado);

        const cambio = new CambioEstadoPedido(nuevoEstado, usuario, motivo);
        pedido.actualizarEstado(estadoNuevo, cambio);

        return pedido;
    }

    obtenerPedidosDeUsuario(idUsuario) {
        return this.pedidosRepository.obtenerDe(idUsuario);
    }

    // ---------------------- Auxiliares

    obtenerUsuario(id) {
        return this.usuariosService.obtenerPor(id);
    }

    existePedido(idPedido) {
        return this.pedidosRepository.existe(idPedido);
    }

    puedePasarAEstado(idPedido, nuevoEstado) {
        const pedido = this.obtenerPedidoPorID(idPedido);

        return this.estadoPedidosService.puedePasarAEstado(pedido.estado, nuevoEstado);
    }

    esPedidoDe(idPedido, idUsuario) {
        const pedido = this.obtenerPedidoPorID(idPedido);
        return pedido.vendedor.id === idUsuario || pedido.comprador.id === idUsuario;
    }

    validarItems(items) {
        if (!this.validarStock(items)) {
            throw new ErrorConflict("No hay stock suficiente para uno o más productos del pedido.");
        }

        if (!this.validarMismoVendedor(items)) {
            throw new ErrorConflict("Todos los ítems del pedido deben pertenecer al mismo vendedor.");
        }

    }

    validarStock(items) {
        return items.every(item => item.tieneStockDisponible());
    }

    validarMismoVendedor(items) {
        const vendedorId = items[0].producto.vendedor.id;
        return items.every(item => item.producto.vendedor.id === vendedorId);
    }



}

export const pedidosService = PedidosService.instance(); //necesario para evitar dependencia circular en usuariosService

