import {Repository} from './Repository.js';
import {NotificacionModel} from "../domain/Notificacion.js";
import {model} from "mongoose";

export class NotificacionRepository extends Repository {

    constructor() {
        super();
        //this.notificacionesPorUsuario = new Map();

        this.model=NotificacionModel;
    }
    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    actualizar(model) {
        return super.actualizar(model).then(result => this.model.populate(result, "usuarioDestino"));
    }

    obtenerNotisUsuario(idUsuario, estadoLeida) {

         return this.model
            .find({usuarioDestino: idUsuario, leida: estadoLeida}, null, null)
            .populate("usuarioDestino");
    }

}

