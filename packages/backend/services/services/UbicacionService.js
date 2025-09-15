import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {UbicacionFactory} from "../factories/UbicacionFactory.js";
import {UbicacionRepository} from "../../repository/UbicacionRepository.js";

export class UbicacionService {

    constructor() {
        if (UbicacionService.instance) {
            return UbicacionService.instance;
        }
        UbicacionService.instance = this;
        this.ubicacionFactory = new UbicacionFactory();
        this.ubicacionRepository = new UbicacionRepository();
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

