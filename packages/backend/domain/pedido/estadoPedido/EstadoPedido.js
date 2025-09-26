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