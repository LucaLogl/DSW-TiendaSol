import { ItemPedidoDTO } from './ItemPedidoDTO.js';

export class PedidoDTO {

    constructor(pedido) {
        this.id = pedido.id;
        this.comprador = pedido.comprador.nombre;
        this.vendedor = pedido.vendedor.nombre;
        this.items = pedido.items.map(item => new ItemPedidoDTO(item));
        this.total = pedido.total;
        this.moneda = pedido.moneda;
        this.direccionEntrega = pedido.direccionEntrega.calle + ' ' + pedido.direccionEntrega.altura;
        this.ubicacionEntrega = [
            pedido.direccionEntrega.ubicacion.ubicacionMapa.ciudad,
            pedido.direccionEntrega.ubicacion.ubicacionMapa.provincia,
            pedido.direccionEntrega.ubicacion.ubicacionMapa.pais
        ].filter(Boolean) // elimina null, undefined o strings vacíos
            .join(', ');
        this.estado = pedido.estado.estadoPedido;
        this.fechaCreacion = pedido.fechaCreacion;
    }
}