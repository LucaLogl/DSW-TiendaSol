import {Pedido} from "../../domain/pedido/Pedido.js";
import {ItemPedido} from "../../domain/pedido/ItemPedido.js";
import {productosService} from "./ServiceFactory.js";

export class PedidosFactory {

    constructor() {
        this.productosService = productosService;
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

    instanciarPedido({ idRelativo, comprador, vendedor, items, total, moneda, direccionEntrega }) {
        const pedido = new Pedido(
            idRelativo,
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

        return pedido;
    }
}

