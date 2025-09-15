
import {PedidosRepository} from "../../repository/PedidosRepository.js";
import {EstadoPedidosService} from "./EstadoPedidosService.js";
import {CambioEstadoPedido} from "../../domain/pedido/CambioEstadoPedido.js";
import {UsuariosService} from "./UsuariosService.js";
import {ErrorConflict} from "../../validation/errores/ErrorConflict.js";
import {PedidosFactory} from "../factories/PedidosFactory.js";

export class PedidosService {

    constructor() {
        if (PedidosService.instance) {
            return PedidosService.instance;
        }
        PedidosService.instance = this;

        this.pedidosRepository = new PedidosRepository();
        this.estadoPedidosService = new EstadoPedidosService();
        this.usuariosService = new UsuariosService();
        this.pedidosFactory = new PedidosFactory();
    }

    // ---------------------- Principales

    crearPedido(body) {
        const comprador = this.obtenerUsuario(body.comprador);
        const vendedor = this.obtenerUsuario(body.vendedor);
        const itemsPedido = this.pedidosFactory.crearItems(body.items);

        if(!this.validarStock(itemsPedido)){
            throw new ErrorConflict("No hay stock suficiente para uno o más productos del pedido.");
        }

        const direccionEntrega = this.pedidosFactory.crearDireccionEntrega(body.direccionEntrega);

        const nuevoPedido = this.pedidosFactory.instanciarPedido({
            comprador: comprador,
            vendedor: vendedor,
            items: itemsPedido,
            total: body.total,
            moneda: body.moneda,
            direccionEntrega: direccionEntrega
        });

        this.pedidosRepository.agregarPedido(nuevoPedido);

        return nuevoPedido;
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
        return this.pedidosRepository.existePedido(idPedido);
    }

    puedePasarAEstado(idPedido, nuevoEstado) {
        const pedido = this.obtenerPedidoPorID(idPedido);

        return this.estadoPedidosService.puedePasarAEstado(pedido.estado, nuevoEstado);
    }

    esPedidoDe(idPedido, idUsuario) {
        const pedido = this.obtenerPedidoPorID(idPedido);
        return pedido.vendedor.id === idUsuario || pedido.comprador.id === idUsuario;
    }

    validarStock(items){
        return items.every(item => item.tieneStockDisponible());
    }
}

