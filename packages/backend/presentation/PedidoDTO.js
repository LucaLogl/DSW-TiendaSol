import { ItemPedidoDTO } from './ItemPedidoDTO.js';

export class PedidoDTO {

    constructor(pedido) {
        this.id = pedido.id;
        this.comprador = pedido.comprador;
        this.vendedor = pedido.vendedor;
        this.items = pedido.items.map(item => new ItemPedidoDTO(item));
        this.total = pedido.total;
        this.moneda = pedido.moneda;
        this.direccionEntrega = pedido.direccionEntrega;
        this.estado = pedido.estado;
        this.fechaCreacion = pedido.fechaCreacion;
    }
}