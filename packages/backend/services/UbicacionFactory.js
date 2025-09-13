import {ProductosRepository} from "../repository/ProductosRepository.js";

export class UbicacionFactory {

    constructor() {
        if (UbicacionFactory.instance) {
            return UbicacionFactory.instance;
        }
        UbicacionFactory.instance = this;
    }

    crearUbicacion(lat, long) {
        //TODO
    }

}

