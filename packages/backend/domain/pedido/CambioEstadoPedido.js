import mongoose from 'mongoose';
const { Schema } = mongoose;
import {estados} from "./estadoPedido/EstadoPedido.js";
import {schemaUsuario} from "../usuario/Usuario.js";

export class CambioEstadoPedido {

    constructor(estado, usuario, motivo) {
        this.fecha = new Date(Date.now());
        this.estado = estado;
        this.usuario = usuario;
        this.motivo = motivo;
    }
}

export const schemaCambioEstado = new Schema({
    fecha: {type: Date, required: true},
    estado: {type: String, enum: estados, required: true},
    usuario: {type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
    motivo: {type: String, required: false}
});