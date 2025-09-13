export class Notificacion {
    constructor(id, idPedido, usuarioDestino, mensaje, fechaAlta, leida, fechaLeida) {
        this.id = id;
        this.idPedido = idPedido;
        this.usuarioDestino = usuarioDestino; // Usuario object
        this.mensaje = mensaje;
        this.fechaAlta = new Date(Date.now());
        this.leida = false;
        this.fechaLeida = null;
    }

    marcarComoLeida() {
        this.leida = true;
        this.fechaLeida = new Date(Date.now());
    }
}