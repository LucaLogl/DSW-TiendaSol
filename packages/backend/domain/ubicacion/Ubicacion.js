import {schemaCoordenadas} from "./Coordenadas.js";
import {schemaUbicacionMapa} from "./UbicacionMapa.js";
import mongoose from 'mongoose';
const { Schema } = mongoose;

export class Ubicacion{

    constructor(coordenadas, ubicacionMapa) {
        this.coordenadas = coordenadas;
        this.ubicacionMapa = ubicacionMapa;
    }
}

export const schemaUbicacion = new Schema({
    coordenadas: {type: schemaCoordenadas, required: true},
    ubicacionMapa: {type: schemaUbicacionMapa, required: true},
});

schemaUbicacion.loadClass(Ubicacion);
export const UbicacionModel = mongoose.model('Ubicacion', schemaUbicacion);