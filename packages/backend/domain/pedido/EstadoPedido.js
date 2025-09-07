export class EstadoPedido {

    constructor(estadoPedido, siguientesEstadoPosibles) {
        this.estadoPedido = estadoPedido;
        this.sgtesEstadosPosibles = siguientesEstadoPosibles;
    }

   puedeSerSiguiente(nuevoEstado) {
       return this.sgtesEstadosPosibles.includes(nuevoEstado);
   }
}