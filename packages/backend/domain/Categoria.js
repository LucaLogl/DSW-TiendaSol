import {Schema} from "mongoose";

export class Categoria {
    constructor(nombre) {
        this.nombre = nombre;
    }}

export const schemaCategoria = new Schema ({
    nombre: { type: String, required: true }
});
