import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {Ubicacion} from "../../domain/ubicacion/Ubicacion.js";
import {Coordenadas} from "../../domain/ubicacion/Coordenadas.js";
import {Pais} from "../../domain/ubicacion/Pais.js";
import {Provincia} from "../../domain/ubicacion/Provincia.js";
import {Ciudad} from "../../domain/ubicacion/Ciudad.js";

export class UbicacionFactory {

    constructor() {
        if (UbicacionFactory.instance) {
            return UbicacionFactory.instance;
        }
        UbicacionFactory.instance = this;
        this.apiURL = new URL('https://api.bigdatacloud.net/data/reverse-geocode-client');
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
                const pais = new Pais(data.countryName);
                const provincia = new Provincia(data.principalSubdivision, pais);
                const ciudad = new Ciudad(data.city, provincia);
                const coordenadas = new Coordenadas(lat, long);

                return new Ubicacion(coordenadas, ciudad);
            })
            .catch((error) => {
                throw error;
            });
    }

}

