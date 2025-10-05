
import {Validator} from "../validation/Validator.js";
import {NotificacionService} from "../services/services/NotificacionService.js";
import {NotificacionDTO} from "../presentation/NotificacionDTO.js";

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
            .then(notificacion => {
                res.status(200).json(notificacion)
            })
            .catch(error => next(error));
    }

}