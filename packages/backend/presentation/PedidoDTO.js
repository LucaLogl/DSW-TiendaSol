import { ItemPedidoDTO } from './ItemPedidoDTO.js';

export class PedidoDTO {

    constructor(pedido) {
        this.id = pedido.id;
        this.idRelativo = pedido.idRelativo ? pedido.idRelativo : pedido.id;
        this.comprador = pedido.comprador;
        this.vendedor = pedido.vendedor;
        this.items = pedido.items.map(item => new ItemPedidoDTO(item));
        this.total = pedido.total;
        this.moneda = pedido.moneda;
        this.direccionEntrega = pedido.direccionEntrega.calle + ' ' + pedido.direccionEntrega.altura;
        this.ubicacionEntrega = [
            pedido.direccionEntrega.ubicacion.ciudad,
            pedido.direccionEntrega.ubicacion.provincia,
            pedido.direccionEntrega.ubicacion.pais
        ].filter(Boolean) // elimina null, undefined o strings vacíos
            .join(', ');
        this.estado = pedido.estado;
        this.fechaCreacion = pedido.fechaCreacion;
        this.historialEstados = pedido.historialEstados || [];
    }
}