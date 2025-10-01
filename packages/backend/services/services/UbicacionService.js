import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {UbicacionFactory} from "../factories/UbicacionFactory.js";
import {UbicacionRepository} from "../../repository/UbicacionRepository.js";

export class UbicacionService {

    constructor() {

        this.ubicacionFactory = UbicacionFactory.instance();
        this.ubicacionRepository = UbicacionRepository.instance();
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    obtenerUbicacion(lat, long) {
        const ubicaciones = this.ubicacionRepository.obtenerUbicacion(lat, long);

        if (ubicaciones.length > 0) {
            return Promise.resolve(ubicaciones.get(0));
        }

        return this.crearUbicacion(lat, long);
    }

    crearUbicacion(lat, long) {
        return this.ubicacionFactory.crearUbicacion(lat, long).
        then(ubicacion => {
            this.ubicacionRepository.agregar(ubicacion);
            return ubicacion;
        }).catch(error => {
            throw error;
        });
    }
}

