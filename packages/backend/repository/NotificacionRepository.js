
export class NotificacionRepository {
    constructor() {
        if (NotificacionRepository.instance) {
            return NotificacionRepository.instance;
        }
        this.notificaciones = new Map();
        NotificacionRepository.instance = this;
    }

    agregarNotificacion(usuario, notificacion) {
        if (!this.notificaciones.has(usuario)) {
            this.notificaciones.set(usuario, []);
        }
        this.notificaciones.get(usuario).push(notificacion);
    }

    eliminarNotificacion(notificacionId) {
        for (let [usuario, notificaciones] of this.notificaciones) {
            const index = notificaciones.findIndex(n => n.id === notificacionId);
            if (index !== -1) {
                notificaciones.splice(index, 1);
            }else {
                throw new Error(`Notificacion ${notificacionId}`); // el error menos claro ? TODO
            }
        }

    }

    borrarAntiguas() {
        // TODO --
    }

}

