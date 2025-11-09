import {Repository} from "./Repository.js";
import {PedidoModel} from "../domain/pedido/Pedido.js";

export class PedidosRepository extends Repository {

     constructor() {
        super();
       // this.pedidos = this.items;
        this.model=PedidoModel;
    }
    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

    agregar(pedido) {
        return super.agregar({
            comprador: pedido.comprador,
            vendedor: pedido.vendedor,
            items: pedido.items,
            total: pedido.total,
            moneda: pedido.moneda,
            direccionEntrega: pedido.direccionEntrega,
            estado: pedido.estado.estadoPedido,
            fechaCreacion: pedido.fechaCreacion,
            historialEstados: pedido.historialEstados
        })
            .then(savedEntity => savedEntity.populate(['comprador', 'vendedor', 'direccionEntrega.ubicacion']));
    }

    obtenerDe(idUsuario) {
        return this.model.find({
            $or: [
                { "comprador": idUsuario },
                { "vendedor": idUsuario }
            ]
        }).populate('direccionEntrega.ubicacion');
    }

    obtenerPorID(id) {
        return super.obtenerPorID(id)
            .then(pedido => pedido.populate(['items.producto', 'direccionEntrega.ubicacion']));
    }

    obtenerCantPedidosDe(idUsuario) {
        return this.model.countDocuments({
            $or: [
                { comprador: idUsuario },
                { vendedor: idUsuario }
            ]
        });
    }



}
