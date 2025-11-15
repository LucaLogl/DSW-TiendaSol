import {PedidosRepository} from "../../repository/PedidosRepository.js";
import {EstadoPedidosService} from "./EstadoPedidosService.js";
import {CambioEstadoPedido} from "../../domain/pedido/CambioEstadoPedido.js";
import {ErrorConflict} from "../../validation/errores/ErrorConflict.js";
import {PedidosFactory} from "../factories/PedidosFactory.js";
import {PedidoDTO} from "../../presentation/PedidoDTO.js";


export class PedidosService {

    constructor(usuariosService, productosService) {

        this.pedidosRepository = PedidosRepository.instance();
        this.estadoPedidosService = EstadoPedidosService.instance();
        this.pedidosFactory = PedidosFactory.instance();
        this.productosService = productosService;
        this.usuariosService = usuariosService;
    }
    /*
        static instance(){
            this._singleton ||= new this();
            return this._singleton;
        }*/

    // ---------------------- Principales

    crearPedido(body) {
        return Promise.all([
            this.obtenerUsuario(body.comprador),  // devuelve CompradorDTO
            this.obtenerUsuario(body.vendedor),   // devuelve VendedorDTO
            this.pedidosFactory.crearItems(body.items),
            this.pedidosRepository.obtenerCantPedidosDe(body.comprador) // devuelve la cantidad de pedidos del comprador
        ])
            .then(([comprador, vendedor, itemsPedido, cantPedidos]) => {
                this.validarItems(itemsPedido);

                console.log('Id relativo: ' ,cantPedidos);

                const pedido = this.pedidosFactory.instanciarPedido({
                    idRelativo: cantPedidos + 1,
                    comprador,
                    vendedor,
                    items: itemsPedido,
                    total: body.total,
                    moneda: body.moneda,
                    direccionEntrega: body.direccionEntregaSchema
                });


                const estadoInicialObj = this.estadoPedidosService.obtenerEstadoPedido("PENDIENTE");
                const cambioInicial = new CambioEstadoPedido(estadoInicialObj ? estadoInicialObj.estadoPedido : "PENDIENTE", comprador.id, "Creación del Pedido");
                pedido.actualizarEstado(estadoInicialObj, cambioInicial);

                return this.productosService.actualizarStock(pedido.items)
                    .then(() => {
                        const pedidoParaGuardar = {
                            ...pedido,
                            comprador: pedido.comprador.id,
                            vendedor: pedido.vendedor.id
                        };
                        console.log(pedidoParaGuardar);
                        return this.pedidosRepository.agregar(pedidoParaGuardar)
                    });
            });
    }


    obtenerPedidoPorID(id) {
        return this.pedidosRepository.obtenerPorID(id);
    }


    actualizarEstado(idPedido, nuevoEstado, idUsuario, motivo) {
        return this.pedidosRepository.obtenerPorID(idPedido)
            .then(pedido =>
                this.obtenerUsuario(idUsuario)
                    .then(usuario => {
                        const estadoNuevo = this.estadoPedidosService.obtenerEstadoPedido(nuevoEstado);
                        const cambio = new CambioEstadoPedido(nuevoEstado, usuario.id, motivo);
                        console.log("Estado nuevo: ", estadoNuevo);
                        pedido.actualizarEstado(estadoNuevo, cambio);
                        return this.pedidosRepository.actualizar(pedido);
                    })
            )
            .then(pedidoActualizado => pedidoActualizado);
    }


    obtenerPedidosDeUsuario(idUsuario, estado) {
        return this.pedidosRepository.obtenerDe(idUsuario, estado)
            .then(pedidos => {
                const mapeados = pedidos.map(pedido => this.toDTO(pedido));
                console.log(mapeados);
                return mapeados;
            });
    }


    contarPedidosUsuario(idUsuario, tipo) {
        return this.pedidosRepository.obtenerCantPedidosDe(idUsuario);
    }

    // ---------------------- Auxiliares
    toDTO(pedidoModel){
        return new PedidoDTO(pedidoModel);
    }

    obtenerUsuario(id) {
        return this.usuariosService.obtenerPor(id).then(usuario => usuario);
    }

    existePedido(idPedido) {
        return this.pedidosRepository.existe(idPedido).then(existe => existe);
    }

    puedePasarAEstado(idPedido, nuevoEstado) {

        return this.obtenerPedidoPorID(idPedido).then(pedido =>
            this.estadoPedidosService.puedePasarAEstado(pedido.estado, nuevoEstado)
        );
    }

    esPedidoDe(idPedido, idUsuario) {
        const pedido = this.obtenerPedidoPorID(idPedido);
        return pedido.vendedor.id === idUsuario || pedido.comprador.id === idUsuario;
    }

    validarItems(items) {
        if (!this.validarStock(items)) {
            throw new ErrorConflict("No hay stock suficiente para uno o más productos del pedido.");
        }

        if (!this.validarMismoVendedor(items)) {
            throw new ErrorConflict("Todos los ítems del pedido deben pertenecer al mismo vendedor.");
        }

    }

    validarStock(items) {
        return items.every(item => item.tieneStockDisponible());
    }

    validarMismoVendedor(items) {
        if (!items || items.length === 0) return false;

        const vendedorId = items[0].producto.vendedor._id;
        return items.every(item => item.producto.vendedor._id.equals(vendedorId));
    }



}
