
import {Pedido} from "../domain/pedido/Pedido";
import {UsuariosRepository} from "../repository/UsuariosRepository";
import {DireccionEntrega} from "../domain/pedido/DireccionEntrega";
import {ProductosRepository} from "../repository/ProductosRepository";
import {PedidosRepository} from "../repository/PedidosRepository";
import {UbicacionFactory} from "./UbicacionFactory";
import {ItemPedido} from "../domain/pedido/ItemPedido";
import {Notificacion} from "../domain/Notificacion";
import {NotificacionService} from "./NotificacionService";
import {EstadoPedidosService} from "./EstadoPedidosService";
import {CambioEstadoPedido} from "../domain/pedido/CambioEstadoPedido";

const {ProductosRepository} = require("../repository/ProductosRepository");
import {UsuariosService} from "./UsuariosService.js";

export class PedidosService {

    constructor() {
        if (PedidosService.instance) {
            return PedidosService.instance;
        }
        PedidosService.instance = this;
        this.proximoID = 1;
    }

    crearPedido(body) {

        const comprador = UsuariosRepository.constructor().obtenerPorID(body.comprador);

        const vendedor = UsuariosRepository.constructor().obtenerPorID(body.vendedor);
        // mapear items a objetos de dominio

        const itemsPedido = body.items.map(item => {
            const producto = ProductosRepository.constructor().obtenerPorID(item);
            return new ItemPedido(producto, item.cantidad, item.precioUnitario);
        });

        //Obtener la instancia de Ubicacion
        const ubicacion = UbicacionFactory.constructor().obtenerUbicacion(
            body.direccionEntrega.ubicacion.coordenadas.lat,
            body.direccionEntrega.ubicacion.coordenadas.lon);

        //Obtener la instancia de DireccionEntrega
        const direccionEntrega = new DireccionEntrega(
            body.direccionEntrega.calle,
            body.direccionEntrega.altura,
            body.direccionEntrega.piso,
            body.direccionEntrega.departamento,
            body.direccionEntrega.codigoPostal,
            ubicacion
        );

        const nuevoPedido = new Pedido(
            this.proximoID++,
            comprador,
            vendedor,
            itemsPedido,
            body.total,
            body.moneda,
            direccionEntrega
        );
        // calcular total si no viene seteado
        if (!nuevoPedido.total || nuevoPedido.total === 0) {
            nuevoPedido.total = nuevoPedido.calcularTotal();
        }

        nuevoPedido.actualizarStock();
        return PedidosRepository.constructor().agregarPedido(nuevoPedido)
            //.then(pedido => pedido)
            ;
    }

    obtenerPorID(id) {
        return  PedidosRepository.constructor().obtenerPorID(id)
            //.then(pedido => pedido)
            ;
    }

    actualizarEstado(idPedido, nuevoEstado, idUsuario, motivo) {
        try {
            const pedido = this.obtenerPorID(idPedido);
            const usuario = UsuariosService.constructor().obtenerPor(idUsuario);

            pedido.estado = EstadoPedidosService.constructor().obtenerEstadoPedido(nuevoEstado);

            const cambio = new CambioEstadoPedido(nuevoEstado, usuario, motivo);
            pedido.historialEstados.push(cambio);

            NotificacionService.constructor().notificarUsuarioPorCambioEstado(pedido, nuevoEstado);

            return pedido;

        } catch (error) {
            throw error;
        }

    }

    obtenerPedidosDeUsuario(idUsuario) {
        if(!UsuariosService.constructor().existeUsuario(idUsuario)) {
            return null;
        }
        return PedidosRepository.constructor().obtenerDe(idUsuario);
    }

    existePedido(idPedido) {
        return PedidosRepository.constructor().existePedido(idPedido);
    }

    puedePasarAEstado(idPedido, nuevoEstado) {
        const pedido = this.obtenerPorID(idPedido);

        return EstadoPedidosService.constructor().puedePasarAEstado(pedido.estado, nuevoEstado);
        // pedido.puedePasarAEstado(nuevoEstado);
    }
}

