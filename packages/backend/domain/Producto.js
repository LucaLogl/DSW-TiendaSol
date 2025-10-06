import {Moneda} from "./Moneda.js";
import {schemaCategoria} from "./Categoria.js";
import {monedaEnum} from "./Moneda.js";
import mongoose from 'mongoose';
const { Schema } = mongoose;
import {schemaUsuario} from "./usuario/Usuario.js";
import {schemaItemPedido} from "./pedido/ItemPedido.js";

export class Producto {

    constructor( vendedor, nombre, titulo, descripcion, categorias, precio, moneda, stock, imagenes) {
        this.vendedor = vendedor;
        this.nombre = nombre;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.categorias = categorias;
        this.precio = precio;
        this.moneda = moneda;
        this.cantInicial = stock; //para poder ordenar por mas vendidos
        this.stock = stock;
        this.imagenes = imagenes;
        //this.archivo = archivo;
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
    //categorias: [{ type: Schema.Types.ObjectId, ref: 'Categoria' }], required: true,
    categorias: {type: [String], required: true}, //todo: revisar esto, implemento lista de categorias para no tener que persistir categorias por separado??
    //descripcion: {type: [String], required: true},
    precio: {type: Number, required: true, min: 0},
    moneda: { type: String, enum: monedaEnum, required: true },
    stock: {type: Number, required: true, min: 0},
    imagenes: {type: [String], required: false},
    //archivo: {type: String, required: false}, //???
    fechaAlta: {type: Date, required: true},
    fechaModificacion: {type: Date, required: true},
    activo: {type: Boolean, required: true},
    cantInicial: {type: Number, required: true, min: 0}
});

schemaProducto.loadClass(Producto);
// De esta manera podemos usar los métodos de la clase Producto en los documentos del modelo

export const ProductoModel = mongoose.model('Producto', schemaProducto);
// De esta manera podemos crear instancias de ProductoModel que tendrán los métodos de la clase Producto
// y además estarán mapeadas a la colección 'Producto' en la base de datos MongoDB
// y tendrán la estructura definida en schemaProducto
//La mayoria de veces vamos a usar el modelo y no la clase directamente
// El modelo es el que nos permite interactuar con la base de datos
// La clase es más para tener una estructura y métodos asociados a esa estructura
