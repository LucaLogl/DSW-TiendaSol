import {Pedido} from "../../domain/pedido/Pedido.js";
import {DireccionEntrega} from "../../domain/pedido/DireccionEntrega.js";
import {UbicacionService} from "../services/UbicacionService.js";
import {ItemPedido} from "../../domain/pedido/ItemPedido.js";
import {EstadoPedidosService} from "../services/EstadoPedidosService.js";
import {productosService} from "./ServiceFactory.js";
import {Ubicacion} from "../../domain/ubicacion/Ubicacion.js";
import {CambioEstadoPedido} from "../../domain/pedido/CambioEstadoPedido.js";

export class PedidosFactory {

    constructor() {
        this.productosService = productosService;
        this.ubicacionService = UbicacionService.instance();
        this.estadoPedidosService = EstadoPedidosService.instance();
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }


    crearItems(items) {
        return Promise.all(
            items.map(({ producto, cantidad, precioUnitario }) => {
                return this.productosService.obtenerPorID(producto)
                    .then(prod => {
                        return new ItemPedido(prod, cantidad, precioUnitario);
                    });
            })
        );
    }


    crearDireccionEntrega(direccion) {

        const ubicacion = new Ubicacion(direccion.ubicacion.ciudad, direccion.ubicacion.provincia, direccion.ubicacion.pais);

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

        //pedido.actualizarStock(); pasarlo al constructor ?

        return pedido;
    }
}

