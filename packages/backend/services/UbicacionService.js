import {ProductosRepository} from "../repository/ProductosRepository.js";

export class UbicacionService {

    constructor() {
        if (UbicacionService.instance) {
            return UbicacionService.instance;
        }
        UbicacionService.instance = this;
    }

    obtenerUbicacion(lat, long) {
        // TODO
    }

    crearUbicacion(lat, long) {
        // TODO
    }
}

