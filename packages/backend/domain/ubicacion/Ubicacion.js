import {schemaCoordenadas} from "./Coordenadas.js";
import {schemaCiudad} from "./Ciudad.js";
import mongoose from 'mongoose';
const { Schema } = mongoose;

export class Ubicacion{

    constructor(coordenadas, ciudad) {
        this.coordenadas = coordenadas;
        this.ciudad = ciudad;

    }

    obtenerCiudad() {
        return this.ciudad;
    }

    obtenerCoordenadas() {
        return this.coordenadas;
    }

    obtenerProvincia() {
        return this.ciudad.provincia;
    }

    obtenerPais() {
        return this.obtenerProvincia().pais;
    }
}

export const schemaUbicacion = new Schema({
    coordenadas: {type: schemaCoordenadas, required: true},
    ciudad: {type: schemaCiudad, required: true},
});
schemaUbicacion.loadClass(Ubicacion);
export const UbicacionModel = mongoose.model('Ubicacion', schemaUbicacion);