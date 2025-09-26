export class EstadoPedido {

    constructor() {
        this.estadoPedido = null;
        this.sgtesEstadosPosibles = null;
    }

   puedeSerSiguiente(nuevoEstado) {
       return this.sgtesEstadosPosibles.includes(nuevoEstado);
   }

   accion(pedido) {}

}
export const estados = ["PENDIENTE", "CONFIRMADO", "EN_PREPARACION", "ENVIADO", "ENTREGADO", "CANCELADO"];
