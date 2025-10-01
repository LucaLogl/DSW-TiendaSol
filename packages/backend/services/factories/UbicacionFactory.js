import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {Ubicacion} from "../../domain/ubicacion/Ubicacion.js";
import {Coordenadas} from "../../domain/ubicacion/Coordenadas.js";
import {Pais} from "../../domain/ubicacion/Pais.js";
import {Provincia} from "../../domain/ubicacion/Provincia.js";
import {UbicacionMapa} from "../../domain/ubicacion/UbicacionMapa.js";

export class UbicacionFactory {

    constructor() {
        this.apiURL = new URL('https://api.bigdatacloud.net/data/reverse-geocode-client');
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    crearUbicacion(lat, long) {
        const queryParams = {
            latitude: lat,
            longitude: long
        };
        this.apiURL.search = new URLSearchParams(queryParams).toString();

        return fetch(this.apiURL)
            .then((r) => r.json())
            .then((data) => {
                const ubicacionMapa = new UbicacionMapa(data.countryName, data.principalSubdivision, data.city);
                const coordenadas = new Coordenadas(lat, long);

                return new Ubicacion(coordenadas, ubicacionMapa);
            })
            .catch((error) => {
                throw error;
            });
    }

}

