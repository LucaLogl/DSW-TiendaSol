import {Moneda} from "./Moneda.js";
import {schemaCategoria} from "./Categoria.js";
import {monedaEnum} from "./Moneda.js";
import {Schema} from "mongoose";
import {schemaUsuario} from "./usuario/Usuario.js";

export class Producto {

    constructor(id, vendedor, nombre, titulo, descripcion, categorias, precio, moneda, stock, imagenes, archivo) {
        this.id = id;
        this.vendedor = vendedor;
        this.nombre = nombre;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.categorias = categorias;
        this.precio = precio;
        this.moneda = moneda;
        this.stock = stock;
        this.imagenes = imagenes;
        this.archivo = archivo;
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
        }else {

        }
    }

    aumentarStock(cantidad) {
        this.stock += cantidad;
        this.fechaModificacion = new Date(Date.now());
    }
}

export const schemaProducto = new Schema({
    vendedor: {type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
    nombre: {type: String, required: true}, //???
    titulo: {type: String, required: true},
    descripcion: {type: String, required: true},
    categorias: [{ type: Schema.Types.ObjectId, ref: 'Categoria', required: true }],
    precio: {type: Number, required: true, min: 0},
    moneda: { type: String, enum: monedaEnum, required: true },
    stock: {type: Number, required: true, min: 0},
    imagenes: {type: [String], required: false},
    archivo: {type: String, required: false}, //???
    fechaAlta: {type: Date, required: true},
    fechaModificacion: {type: Date, required: true},
    activo: {type: Boolean, required: true}

});

//schemaProducto.loadClass(Producto);

//const productoModel = mongoose.model('Producto', schemaProducto);
// Pedido.save()

