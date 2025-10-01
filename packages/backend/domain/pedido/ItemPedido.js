import {schemaProducto} from "../Producto.js";
import mongoose from 'mongoose';
const { Schema } = mongoose;

export class ItemPedido {

    constructor(producto, cantidad, precioUnitario) {
        this.producto = producto;
        this.cantidad = cantidad;
        this.precioUnitario = precioUnitario;
    }

    subtotal() {
        return this.cantidad * this.precioUnitario;
    }

    actualizarStock() {
        this.producto.reducirStock(this.cantidad);
    }

    tieneStockDisponible() {

        return this.producto.estaDisponible(this.cantidad);
    }

}
export const schemaItemPedido = new Schema({
    producto: {type: Schema.Types.ObjectId, ref: 'Producto', required: true },
    cantidad: {type: Number, required: true, min: 0},
    precioUnitario: {type: Number, required: true, min: 0}
});
//schemaItemPedido.loadClass(ItemPedido);
//export const ItemPedidoModel = mongoose.model('ItemPedido', schemaItemPedido);