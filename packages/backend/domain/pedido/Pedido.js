import {ItemPedido} from "./ItemPedido.js";
import {EstadoPedido} from "./estadoPedido/EstadoPedido.js";
import {PedidosService} from "../../services/services/PedidosService.js";
import {EstadoPedidosService} from "../../services/services/EstadoPedidosService.js";
import mongoose from 'mongoose';
const { Schema } = mongoose;

import {Moneda} from "../Moneda.js";
import {estados} from "./estadoPedido/EstadoPedido.js";
import {monedaEnum} from "../Moneda.js";

import {schemaUsuario} from "../usuario/Usuario.js";
import {schemaItemPedido} from "./ItemPedido.js";
import {schemaDireccionEntrega} from "./DireccionEntrega.js";
import {schemaCambioEstado} from "./CambioEstadoPedido.js";

export class Pedido {

    constructor(id, comprador, vendedor, items,total, moneda, direccionEntrega, estado) {
        this.id = id;
        this.comprador = comprador;
        this.vendedor = vendedor;
        this.items = items;
        this.total = total;
        this.moneda = moneda;
        this.direccionEntrega = direccionEntrega;
        this.estado = estado;
        this.fechaCreacion = new Date(Date.now());
        this.historialEstados = [];
    }

    calcularTotal() {
        this.total = this.items.reduce((acum, item) => {
            return acum + (item.subtotal());
        }, 0);
        return this.total;
    }

    actualizarStock() {
        this.items.forEach(item => {
            item.actualizarStock();
        });
    }

    actualizarEstado(nuevoEstado, cambio) {
        this.estado = nuevoEstado;
        this.historialEstados.push(cambio);
        this.estado.accion(this);
    }

}



export const schemaPedido = new Schema({
    comprador: {type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
    vendedor: {type: Schema.Types.ObjectId, ref: 'Usuario', required: true },
    //items: [{ type: Schema.Types.ObjectId, ref: 'ItemPedido' }], required: true,
    items: {type: [schemaItemPedido], required: true},
    total: {type: Number, required: true, min: 0},
    moneda: {type: String, enum: monedaEnum ,required: true},
    direccionEntrega: {type: schemaDireccionEntrega, required: true},
    estado: {type: String, enum: estados, required: true},
    fechaCreacion: {type: Date, required: true},
    historialEstados: {type: [schemaCambioEstado], required: true}
});

schemaPedido.loadClass(Pedido);
export const PedidoModel = mongoose.model('Pedido', schemaPedido);


