
export class Pedido {

    constructor(id, comprador, vendedor, items, total, moneda, direccionEntrega, estado, historialEstados) {
        this.id = id;
        this.comprador = comprador;
        this.vendedor = vendedor;
        this.items = items;
        this.total = total;
        this.moneda = moneda;
        this.direccionEntrega = direccionEntrega;
        this.estado = estado;
        this.fechaCreacion = new Date(Date.now());
        this.historialEstados = historialEstados;
    }
}