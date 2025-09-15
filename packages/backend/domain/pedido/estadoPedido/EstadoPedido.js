export class EstadoPedido {

    constructor() {
        this.estadoPedido = null;
        this.sgtesEstadosPosibles = null;
        this.usuariosPermitidos = null;
    }

   puedeSerSiguiente(nuevoEstado) {
       return this.sgtesEstadosPosibles.includes(nuevoEstado);
   }

   accion(pedido) {}

   tienePermiso(rolUsuario) {
       return this.usuariosPermitidos.includes(rolUsuario);
   }
}