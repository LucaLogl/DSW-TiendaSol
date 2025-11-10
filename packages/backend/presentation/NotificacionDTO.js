export class NotificacionDTO {

    constructor(notificacion) {
        this.id = notificacion.id;
        this.idPedido = notificacion.idPedido;
        this.usuarioDestino = notificacion.usuarioDestino.nombre;
        this.mensaje = notificacion.mensaje;
        this.leida = notificacion.leida;
        this.fechaLeida = notificacion.fechaLeida;
        this.fechaAlta = notificacion.fechaAlta;
    }

}