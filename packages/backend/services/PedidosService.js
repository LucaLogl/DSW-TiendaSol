
import {Pedido} from "../domain/pedido/Pedido";
import {UsuariosRepository} from "../repository/UsuariosRepository";
import {DireccionEntrega} from "../domain/pedido/DireccionEntrega";
import {ProductosRepository} from "../repository/ProductosRepository";
import {PedidosRepository} from "../repository/PedidosRepository";
import {UbicacionService} from "./UbicacionService";
import {ItemPedido} from "../domain/pedido/ItemPedido";
import {Notificacion} from "../domain/Notificacion";
import {NotificacionService} from "./NotificacionService";
import {EstadoPedidosService} from "./EstadoPedidosService";
import {CambioEstadoPedido} from "../domain/pedido/CambioEstadoPedido";

const {ProductosRepository} = require("../repository/ProductosRepository");
import {UsuariosService} from "./UsuariosService.js";

export class PedidosService {

    constructor() {
        if (PedidosService.instance) {
            return PedidosService.instance;
        }
        PedidosService.instance = this;
        this.proximoID = 1;

        this.pedidosRepository = new PedidosRepository();
        this.productosService = new ProductosService();
        this.ubicacionService = new UbicacionService();
        this.estadoPedidosService = new EstadoPedidosService();
        this.usuariosService = new UsuariosService();
    }

    // ---------------------- Principales

    crearPedido(body) {
        const comprador = this.obtenerUsuario(body.comprador);
        const vendedor = this.obtenerUsuario(body.vendedor);
        const itemsPedido = this.crearItems(body.items);
        const direccionEntrega = this.crearDireccionEntrega(body.direccionEntrega);

        const nuevoPedido = this.instanciarPedido({
            comprador: comprador,
            vendedor: vendedor,
            items: itemsPedido,
            total: body.total,
            moneda: body.moneda,
            direccionEntrega: direccionEntrega
        });

        return this.pedidosRepository.agregarPedido(nuevoPedido);
    }

    obtenerPedidoPorID(id) {
        return this.pedidosRepository.obtenerPorID(id);
    }

    actualizarEstado(idPedido, nuevoEstado, idUsuario, motivo) {
        const pedido = this.obtenerPorID(idPedido);
        const usuario = this.obtenerUsuario(idUsuario);

        pedido.estado = this.estadoPedidosService.obtenerEstadoPedido(nuevoEstado);

        const cambio = new CambioEstadoPedido(nuevoEstado, usuario, motivo);
        pedido.historialEstados.push(cambio);

        return pedido;
    }

    obtenerPedidosDeUsuario(idUsuario) {
        return PedidosRepository.constructor().obtenerDe(idUsuario);
    }

    // ---------------------- Auxiliares

    obtenerUsuario(id) {
        return this.usuariosService.obtenerPor(id);
    }

    crearItems(items) {
        return items.map(({ idProducto, cantidad, precioUnitario }) => {
            const producto = this.productosService.obtenerPorID(idProducto);
            return new ItemPedido(producto, cantidad, precioUnitario);
        });
    }

    crearDireccionEntrega(direccion) {
        const ubicacion = this.ubicacionService.obtenerUbicacion(
            direccion.ubicacion.coordenadas.lat,
            direccion.ubicacion.coordenadas.lon
        );
        return new DireccionEntrega(
            direccion.calle,
            direccion.altura,
            direccion.piso,
            direccion.departamento,
            direccion.codigoPostal,
            ubicacion
        );
    }

    instanciarPedido({ comprador, vendedor, items, total, moneda, direccionEntrega }) {
        const pedido = new Pedido(
            this.proximoID++,
            comprador,
            vendedor,
            items,
            total,
            moneda,
            direccionEntrega
        );

        if (!pedido.total || pedido.total === 0) {
            pedido.total = pedido.calcularTotal();
        }

        pedido.actualizarStock(); // pasarlo al constructor ?

        return pedido;
    }

    existePedido(idPedido) {
        return PedidosRepository.constructor().existePedido(idPedido);
    }

    puedePasarAEstado(idPedido, nuevoEstado) {
        const pedido = this.obtenerPorID(idPedido);

        return EstadoPedidosService.constructor().puedePasarAEstado(pedido.estado, nuevoEstado);
    }

    esPedidoDe(idPedido, idUsuario) {
        const pedido = this.obtenerPedidoPorID(idPedido);
        return pedido.vendedor.id === idUsuario || pedido.comprador.id === idUsuario;
    }
}

