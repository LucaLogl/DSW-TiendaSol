
import {PedidosRepository} from "../../repository/PedidosRepository.js";
import {EstadoPedidosService} from "./EstadoPedidosService.js";
import {CambioEstadoPedido} from "../../domain/pedido/CambioEstadoPedido.js";
import {UsuariosService} from "./UsuariosService.js";
import {ErrorConflict} from "../../validation/errores/ErrorConflict.js";
import {PedidosFactory} from "../factories/PedidosFactory.js";
import {PedidoDTO} from "../../presentation/PedidoDTO.js";
import {ProductosService} from "./ProductosService.js";


export class PedidosService {

    constructor() {

        this.pedidosRepository = PedidosRepository.instance();
        this.estadoPedidosService = EstadoPedidosService.instance();
        this.usuariosService = UsuariosService.instance();
        this.pedidosFactory = PedidosFactory.instance();
        this.productosService = ProductosService.instance();
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    // ---------------------- Principales

    crearPedido(body) {
        let pedido;
        return Promise.all([
            this.obtenerUsuario(body.comprador),
            this.obtenerUsuario(body.vendedor),
            this.pedidosFactory.crearItems(body.items)
        ])
            .then(([comprador, vendedor, itemsPedido]) => {

            this.validarItems(itemsPedido);

            return this.pedidosFactory.crearDireccionEntrega(body.direccionEntrega)
                .then(direccionEntrega => {
                    pedido = this.pedidosFactory.instanciarPedido({
                        comprador: comprador,
                        vendedor: vendedor,
                        items: itemsPedido,
                        total: body.total,
                        moneda: body.moneda,
                        direccionEntrega: direccionEntrega});

                      this.productosService.actualizarStock(pedido.items)
                })
                .then (() => {
                    return this.pedidosRepository.agregar(pedido);});

        });
    }

    obtenerPedidoPorID(id) {
        return this.pedidosRepository.obtenerPorID(id)
            .then(pedido => pedido.populate(['direccionEntrega.ubicacion']));
    }


    actualizarEstado(idPedido, nuevoEstado, idUsuario, motivo) {
        return this.pedidosRepository.obtenerPorID(idPedido)
            .then(pedido => pedido.populate(['items.producto', 'direccionEntrega.ubicacion']))
            .then(pedido =>
                this.obtenerUsuario(idUsuario)
                    .then(usuario => {
                    const estadoNuevo = this.estadoPedidosService.obtenerEstadoPedido(nuevoEstado);
                    const cambio = new CambioEstadoPedido(nuevoEstado, usuario, motivo);
                    pedido.actualizarEstado(estadoNuevo, cambio);
                    return this.pedidosRepository.actualizar(pedido);
                })
            )
            .then(pedidoActualizado => pedidoActualizado);
    }


    obtenerPedidosDeUsuario(idUsuario) {
        return this.pedidosRepository.obtenerDe(idUsuario)
            .then(pedidos => pedidos);
    }

    toDTO(pedidoModel){
        return new PedidoDTO(pedidoModel);
    }

    // ---------------------- Auxiliares

    obtenerUsuario(id) {
        return this.usuariosService.obtenerPor(id).then(usuario => usuario);
    }

    existePedido(idPedido) {
        return this.pedidosRepository.existe(idPedido).then(existe => existe);
    }

    puedePasarAEstado(idPedido, nuevoEstado) {

        return this.obtenerPedidoPorID(idPedido).then(pedido =>
            this.estadoPedidosService.puedePasarAEstado(pedido.estado, nuevoEstado)
        );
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
        if (!items || items.length === 0) return false;

        const vendedorId = items[0].producto.vendedor._id;
        return items.every(item => item.producto.vendedor._id.equals(vendedorId));
    }



}

export const pedidosService = PedidosService.instance(); //necesario para evitar dependencia circular en usuariosService

