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
        const leida = req.body.leida;

        this.validator.checkBodyNotiComoLeida(idNoti, leida)
            .then(() => this.notificacionService.marcarComoLeida(idNoti))
            .then(notificacion => {
                res.status(200).json(notificacion)
            })
            .catch(error => next(error));
    }

}