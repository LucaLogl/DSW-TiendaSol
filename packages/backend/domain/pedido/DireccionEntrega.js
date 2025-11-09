import mongoose from 'mongoose';
import {schemaUbicacion} from "../ubicacion/Ubicacion.js";
const { Schema } = mongoose;

export class DireccionEntrega {
    
    constructor(calle, altura, codigoPostal, ubicacion, descripcion) {
        this.calle = calle;               // String
        this.altura = altura;             // Int
        this.codigoPostal = codigoPostal; // String
        this.ubicacion = ubicacion;       // Ubicacion
        this.descripcion = descripcion;
    }
}

export const schemaDireccionEntrega = new Schema({
    calle: {type: String, required: true},
    altura: {type: Number, required: true},
    codigoPostal: {type: String, required: true},
    ubicacion: {type: schemaUbicacion, required: true},
    descripcion: {type: String, required: false}
});