import {schemaCoordenadas} from "./Coordenadas.js";
import {schemaUbicacionMapa} from "./UbicacionMapa.js";
import mongoose from 'mongoose';
const { Schema } = mongoose;

export class Ubicacion{

    constructor(ciudad, provincia, pais) {
        this.ciudad = ciudad;
        this.provincia = provincia;
        this.pais = pais;
    }
}

export const schemaUbicacion = new Schema({
    ciudad: { type: String, required: true },
    provincia : { type: String, required: false },
    pais: { type: String, required: true }
});

schemaUbicacion.loadClass(Ubicacion);
export const UbicacionModel = mongoose.model('Ubicacion', schemaUbicacion);