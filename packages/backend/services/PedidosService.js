
import {Pedido} from "../domain/pedido/Pedido.js";
import {DireccionEntrega} from "../domain/pedido/DireccionEntrega.js";
import {PedidosRepository} from "../repository/PedidosRepository.js";
import {UbicacionService} from "./UbicacionService.js";
import {ItemPedido} from "../domain/pedido/ItemPedido.js";
import {EstadoPedidosService} from "./EstadoPedidosService.js";
import {CambioEstadoPedido} from "../domain/pedido/CambioEstadoPedido.js";
import {UsuariosService} from "./UsuariosService.js";
import {ProductosService} from "./ProductosService.js";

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

        if(!this.validarStock(itemsPedido)){
            throw new Error("No hay stock suficiente para uno o más productos del pedido.");
        }

        const direccionEntrega = this.crearDireccionEntrega(body.direccionEntrega);

        const nuevoPedido = this.instanciarPedido({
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

        pedido.estado = this.estadoPedidosService.obtenerEstadoPedido(nuevoEstado);

        const cambio = new CambioEstadoPedido(nuevoEstado, usuario, motivo);
        pedido.agregarCambioEstado(cambio);

        return pedido;
    }

    obtenerPedidosDeUsuario(idUsuario) {
        return this.pedidosRepository.obtenerDe(idUsuario);
    }

    // ---------------------- Auxiliares

    obtenerUsuario(id) {
        return this.usuariosService.obtenerPor(id);
    }

    crearItems(items) {

        return items.map(({ producto, cantidad, precioUnitario }) => {
            const productoI = this.productosService.obtenerPorID(producto);
            return new ItemPedido(productoI, cantidad, precioUnitario);
        });
    }

    crearDireccionEntrega(direccion) {

        /*
            const ubicacion = this.ubicacionService.obtenerUbicacion(
            direccion.ubicacion.coordenadas.lat,
            direccion.ubicacion.coordenadas.lon
        );*/
        return new DireccionEntrega(
            direccion.calle,
            direccion.altura,
            direccion.piso,
            direccion.departamento,
            direccion.codigoPostal,
            null
           // ubicacion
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

