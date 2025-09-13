const {ProductosRepository} = require("../repository/ProductosRepository");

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
}

