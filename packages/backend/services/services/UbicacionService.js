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
        let ubicacion = this.ubicacionRepository.obtenerUbicacion(lat, long);

        if (!ubicacion) {
            ubicacion = this.crearUbicacion(lat, long);
        }

        return ubicacion;
    }

    crearUbicacion(lat, long) {
        return this.ubicacionFactory.crearUbicacion(lat, long).
        then(ubicacion => {
            this.ubicacionRepository.agregarUbicacion(ubicacion);
        }).catch(error => {
            throw error;
        });
    }
}

