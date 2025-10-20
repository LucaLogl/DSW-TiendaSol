import {UbicacionFactory} from "../factories/UbicacionFactory.js";
import {UbicacionRepository} from "../../repository/UbicacionRepository.js";
import {Ubicacion} from "../../domain/ubicacion/Ubicacion.js";

export class UbicacionService {

    constructor() {

        this.ubicacionFactory = UbicacionFactory.instance();
        this.ubicacionRepository = UbicacionRepository.instance();
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    obtenerUbicacion(ciudad, provincia, pais ) {
        const ubicaciones = this.ubicacionRepository.obtenerUbicacion(ciudad, provincia, pais);

        if (ubicaciones.length > 0 || !ubicaciones) {
            return Promise.resolve(ubicaciones.get(0));
        }

        return this.crearUbicacion(ciudad, provincia, pais);
    }

    crearUbicacion(ciudad, provincia, pais) {
        const ubicacion = new Ubicacion(ciudad, provincia, pais);
        return this.ubicacionRepository.agregar(ubicacion)
            .catch(error => {
            throw error;
        });
    }
}

