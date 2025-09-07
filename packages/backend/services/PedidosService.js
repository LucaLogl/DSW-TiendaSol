import {Pedido} from "../domain/pedido/Pedido";
import {UsuariosRepository} from "../repository/UsuariosRepository";
import {DireccionEntrega} from "../domain/pedido/DireccionEntrega";
import {ProductosRepository} from "../repository/ProductosRepository";
import {PedidoRepository} from "../repository/PedidoRepository";
import {UbicacionFactory} from "./UbicacionFactory";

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
        if (!comprador) {
            throw new Error("No existe el usuario comprador");
        }

        // mapear items a objetos de dominio
        const itemsPedido= body.items.map(item => {
            const producto = ProductosRepository.constructor().obtenerPorID(item);
            return {
                producto: producto,
                cantidad: item.cantidad,
                precioUnitario: item.precioUnitario
            };
        } );
        // TODO: validar que los productos existan y tengan stock

        //Obtener la instancia de Ubicacion
        const ubicacion= UbicacionFactory.constructor().crearUbicacion(
            //TODO: ver bien q me llega del front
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
            null,
            itemsPedido,
            body.total,
            body.moneda,
            direccionEntrega
        );
        // calcular total si no viene seteado
        if (!nuevoPedido.total || nuevoPedido.total === 0) {
            nuevoPedido.total = nuevoPedido.calcularTotal();
        }

        return nuevoPedido; //TODO: persistir
    }

    obtenerPorID(id) {
    }

    actualizarEstado(pedido, nuevoEstado, quien, motivo) {
    }

    obtenerPedidosDeUsuario(usuario) {
    }

}

