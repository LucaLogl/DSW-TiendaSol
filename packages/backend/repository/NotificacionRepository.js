import {Repository} from './Repository.js';
import {NotificacionModel} from "../domain/Notificacion.js";

export class NotificacionRepository extends Repository {

    constructor() {
        super();
        this.notificacionesPorUsuario = new Map();

        this.model=NotificacionModel;
    }
    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    agregarNotificacion(usuario, notificacion) {
        if (!this.notificacionesPorUsuario.has(usuario)) {
            this.notificacionesPorUsuario.set(usuario, []);
        }
        this.notificacionesPorUsuario.get(usuario).push(notificacion);
    }

    eliminar(notificacionId) {
        for (let [usuario, notificaciones] of this.notificacionesPorUsuario) {
            const index = notificaciones.findIndex(n => n.id === notificacionId);
            if (index !== -1) {
                notificaciones.splice(index, 1);
            }else {
                throw new Error(`Notificacion ${notificacionId}`); // el error menos claro ? TODO
            }
        }

    }

    existe(id) {
        return super.existe(id);
    }

    obtenerNotisUsuario(idUsuario, estadoLeida) {
        return super.obtenerTodos().then(notificaciones => {
            return notificaciones.filter(noti => noti.usuario === idUsuario && noti.leida === estadoLeida);
        });
    }


}

