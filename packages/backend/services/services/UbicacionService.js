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
        const ubicacion = this.ubicacionRepository.obtenerUbicacion(lat, long);

        if (ubicacion) {
            return Promise.resolve(ubicacion);
        }

        return this.crearUbicacion(lat, long);
    }

    crearUbicacion(lat, long) {
        return this.ubicacionFactory.crearUbicacion(lat, long).
        then(ubicacion => {
            this.ubicacionRepository.agregarUbicacion(ubicacion);
            return ubicacion;
        }).catch(error => {
            throw error;
        });
    }
}

