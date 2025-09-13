
export class NotificacionRepository {
    constructor() {
        if (NotificacionRepository.instance) {
            return NotificacionRepository.instance;
        }
        this.notificacionesPorUsuario = new Map();
        NotificacionRepository.instance = this;
    }

    agregarNotificacion(usuario, notificacion) {
        if (!this.notificacionesPorUsuario.has(usuario)) {
            this.notificacionesPorUsuario.set(usuario, []);
        }
        this.notificacionesPorUsuario.get(usuario).push(notificacion);
    }

    eliminarNotificacion(notificacionId) {
        for (let [usuario, notificaciones] of this.notificacionesPorUsuario) {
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

