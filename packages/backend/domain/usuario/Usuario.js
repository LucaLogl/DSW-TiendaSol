import mongoose from 'mongoose';
const { Schema } = mongoose;
import {tipoUsuarioEnum} from "./TipoUsuario.js";

export class Usuario {

    constructor({nombre, email, telefono, tipo}) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
        this.tipo = tipo;
        this.fechaAlta = new Date(Date.now());
    }

    static obtenerUsuario({nombre, email, telefono, tipo, fechaAlta}) {
        return new Usuario({nombre, email, telefono, tipo, fechaAlta});
    }

}




export const schemaUsuario = new Schema({
    nombre: {type: String, required: true},
    email: {type: String, required: true},
    telefono: {type: Number, required: false},
    tipo: {type: String, enum: tipoUsuarioEnum, required: true},
    fechaAlta: {type: Date, required: true}
});
schemaUsuario.loadClass(Usuario);

export const UsuarioModel = mongoose.model('Usuario', schemaUsuario);