import {monedaEnum} from "./Moneda.js";
import mongoose from 'mongoose';
const { Schema } = mongoose;

export class Producto {

    constructor( vendedor, nombre, descripcion, categorias, precio, moneda, stock, imagenes) {
        this.vendedor = vendedor;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.categorias = categorias;
        this.precio = precio;
        this.moneda = moneda;
        this.cantInicial = stock;
        this.stock = stock;
        this.imagenes = imagenes;
        this.fechaAlta = new Date(Date.now());
        this.fechaModificacion = new Date(Date.now());
        this.activo = true;
    }

    estaDisponible(cantidad) {
        return this.activo && this.stock >= cantidad;
    }

    reducirStock(cantidad) {
        if (this.estaDisponible(cantidad)) {
            this.stock -= cantidad;
            this.fechaModificacion = new Date(Date.now());
        } else {

        }
    }

    aumentarStock(cantidad) {
        this.stock += cantidad;
        this.fechaModificacion = new Date(Date.now());

    }
}

export const schemaProducto = new Schema({
    vendedor: {type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
    nombre: {type: String, required: true},
    descripcion: {type: String, required: true},
    categorias: {type: [String], required: true},
    precio: {type: Number, required: true, min: 0},
    moneda: { type: String, enum: monedaEnum, required: true },
    stock: {type: Number, required: true, min: 0},
    imagenes: {type: [String], required: false},
    fechaAlta: {type: Date, required: true},
    fechaModificacion: {type: Date, required: true},
    activo: {type: Boolean, required: true},
    cantInicial: {type: Number, required: true, min: 0}
});

schemaProducto.loadClass(Producto);

export const ProductoModel = mongoose.model('Producto', schemaProducto);