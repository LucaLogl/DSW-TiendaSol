import {Repository} from "./Repository.js";
import {UbicacionModel} from "../domain/ubicacion/Ubicacion.js";

export class UbicacionRepository extends Repository {

    constructor() {
        super();
        this.model = UbicacionModel;
    }

    static instance() {
        this._singleton ||= new this();
        return this._singleton;
    }

    obtenerUbicacion(ciudad, provincia, pais) {
        const filtro = { ciudad, provincia, pais };
        return this.model.findOne(filtro)
            .then(result => {
                if (!result) return null;
            });
    }
}