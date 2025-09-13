const {ProductosRepository} = require("../repository/ProductosRepository");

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

