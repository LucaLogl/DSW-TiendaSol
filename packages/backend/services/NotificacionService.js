const {ProductosRepository} = require("../repository/ProductosRepository");

export class NotificacionService {

    constructor() {
        if (NotificacionService.instance) {
            return NotificacionService.instance;
        }
        NotificacionService.instance = this;
    }

    notificarUsuario() {
    }
}

