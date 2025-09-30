import mongoose from 'mongoose';
const { Schema } = mongoose;

export class Categoria {
    constructor(nombre) {
        this.nombre = nombre;
    }}

export const schemaCategoria = new Schema ({
    nombre: { type: String, required: true }
});

schemaCategoria.loadClass(Categoria);
export const CategoriaModel = mongoose.model('Categoria', schemaCategoria);
