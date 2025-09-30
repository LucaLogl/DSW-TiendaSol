import mongoose from 'mongoose';
const { Schema } = mongoose;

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

export const schemaNotificacion = new Schema({
    idPedido: {type: Schema.Types.ObjectId, ref: "Pedido", required: true},
    usuarioDestino: {type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
    mensaje: {type: String, required: false},
    fechaAlta: {type: Date, required: true},
    leida: {type: Boolean, required: true},
    fechaLeida: {type: Date, required: true},
});

schemaNotificacion.loadClass(Notificacion);

export const NotificacionModel = mongoose.model('Notificacion', schemaNotificacion);