import mongoose from 'mongoose';
const { Schema } = mongoose;

export class DireccionEntrega {
    
    constructor(calle, altura, piso, departamento, codigoPostal, ubicacion, descripcion) {
        this.calle = calle;               // String
        this.altura = altura;             // Int
        this.piso = piso;                 // Int
        this.departamento = departamento; // String
        this.codigoPostal = codigoPostal; // String
        this.ubicacion = ubicacion;       // Ubicacion
        this.descripcion = descripcion;
    }
}

export const schemaDireccionEntrega = new Schema({
    calle: {type: String, required: true},
    altura: {type: Number, required: true},
    piso: {type: Number, required: false},
    departamento: {type: String, required: false},
    codigoPostal: {type: String, required: true},
    ubicacion: {type: Schema.Types.ObjectId, ref: 'Ubicacion', required: true},
    descripcion: {type: String, required: true}
});