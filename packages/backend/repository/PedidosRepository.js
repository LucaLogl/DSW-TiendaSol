import {Repository} from "./Repository.js";
import {PedidoModel} from "../domain/pedido/Pedido.js";
import { ErrorNotFound } from "../validation/errores/ErrorNotFound.js";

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

    //metodo extra de este repositorio
    /*obtenerDe(idUsuario) {

        return this.pedidos.filter(
            (pedido) => pedido.comprador.id === idUsuario || pedido.vendedor.id === idUsuario
        );
     }*/

    obtenerDe(idUsuario) {
        return this.model.find({
            $or: [
                { "comprador": idUsuario },
                { "vendedor": idUsuario }
            ]
        }).populate('direccionEntrega.ubicacion');
    }


}


/*obtenerPorID(id) {
    return new Promise((resolve, reject) => {
        const pedido = this.pedidos.find(pedido => pedido.id === id);
        if (!pedido) {
            return reject(new Error(`Pedido con id ${id} no encontrado`));
        }
        resolve(pedido);
    });
}*/

/*obtenerDe(idUsuario) {
    return new Promise((resolve) => {
        const pedidosUsuario = this.pedidos.filter(
            (pedido) =>
                pedido.comprador.id === idUsuario ||
                pedido.vendedor.id === idUsuario
        );
        resolve(pedidosUsuario);
    });
}*/

/*
agregarPedido(nuevoPedido) {
    return new Promise((resolve) => {
        this.pedidos.push(nuevoPedido);
        resolve(nuevoPedido);
        });
    }
* */