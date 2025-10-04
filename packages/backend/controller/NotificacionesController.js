
import {Validator} from "../validation/Validator.js";
import {NotificacionService} from "../services/services/NotificacionService.js";

export class NotificacionesController{

    constructor() {
        this.validator = Validator.instance();
        this.notificacionService = NotificacionService.instance();
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    marcarComoLeida = (req, res, next) => {
        const idNoti = req.params.idNotificacion;

        this.validator.checkBodyNotiComoLeida(idNoti)
            .then(() => this.notificacionService.marcarComoLeida(idNoti))
            .then(() => res.status(200).json({message: "Notificación marcada como leída"}))
            .catch(error => next(error));
    }

    obtenerNoLeidasDeUsuario = (req, res, next) => {
        const idUsuario = req.params.idUsuario;

        this.validator.checkBodyObtenerNotiUsuario(idUsuario)
            .then(() => this.notificacionService.obtenerNotisUsuario(idUsuario, false))
            .then(notificaciones => res.status(200).json(notificaciones))
            .catch(error => next(error));
    }

    obtenerLeidasDeUsuario = (req, res, next) => {
        const idUsuario = req.params.idUsuario;

        this.validator.checkBodyObtenerNotiUsuario(idUsuario)
            .then(() => this.notificacionService.obtenerNotisUsuario(idUsuario, true))
            .then(notificaciones => res.status(200).json(notificaciones))
            .catch(error => next(error));
    }

}