
import {Pedido} from "../../domain/pedido/Pedido.js";
import {DireccionEntrega} from "../../domain/pedido/DireccionEntrega.js";
import {UbicacionService} from "../services/UbicacionService.js";
import {ItemPedido} from "../../domain/pedido/ItemPedido.js";
import {EstadoPedidosService} from "../services/EstadoPedidosService.js";
import {ProductosService} from "../services/ProductosService.js";

export class PedidosFactory {

    constructor() {
        if (PedidosFactory.instance) {
            return PedidosFactory.instance;
        }
        PedidosFactory.instance = this;
        this.proximoID = 1;

        this.productosService = new ProductosService();
        this.ubicacionService = new UbicacionService();
        this.estadoPedidosService = new EstadoPedidosService();
    }

    crearItems(items) {

        return items.map(({ producto, cantidad, precioUnitario }) => {
            const productoI = this.productosService.obtenerPorID(producto);
            return new ItemPedido(productoI, cantidad, precioUnitario);
        });
    }

    crearDireccionEntrega(direccion) {

        const ubicacion = this.ubicacionService.obtenerUbicacion(
            direccion.coordenadas.lat,
            direccion.coordenadas.lon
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
            direccionEntrega,
            this.estadoPedidosService.obtenerEstadoPedido("PENDIENTE")
        );

        if (!pedido.total || pedido.total === 0) {
            pedido.total = pedido.calcularTotal();
        }

        pedido.actualizarStock(); // pasarlo al constructor ?
        return pedido;
    }
}

