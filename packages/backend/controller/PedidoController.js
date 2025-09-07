import {UsuariosService} from "../services/UsuariosService.js";
import {PedidosService} from "../services/PedidosService.js";
import {z} from "zod";

export class PedidoController{
    constructor(){
        if (PedidoController.instance) {
            return PedidoController.instance;
        }
        PedidoController.instance = this;
    }

    cambiarEstadoPedido(req, res) {
        const body = req.body;
        const idPedido = req.params.idPedido;
        const resultBody = cambioEstadoPedidoSchema.safeParse(body);

        if (resultBody.error) {
            res.status(400).json(resultBody.error.issues)
            return
        }

        const {idUsuario, nuevoEstado, motivo}  = resultBody.data;

        if(!this.checkBodyCambioEstadoPedido(idUsuario, nuevoEstado, motivo)) {
            return;
        }

        const pedido = PedidosService.constructor().obtenerPorID(idPedido);
        const usuario = UsuariosService.constructor().obtenerPor(idUsuario);

        PedidosService.constructor().actualizarEstado(pedido, nuevoEstado, usuario, motivo);
        res.status(200).json(pedido);
    }

    checkBodyCambioEstadoPedido(res, idPedido, idUsuario, nuevoEstado) {
        if(!PedidosService.constructor().existePedido(idPedido)) {
            res.status(404).json({error: "ERROR: No se encontro en el pedido."})
            return false;
        }

        if(!UsuariosService.constructor().existeUsuario(idUsuario)) {
            res.status(404).json({error: "ERROR: No se encontro el usuario."})
            return false;
        }

        if(!UsuariosService.constructor().tienePermiso(nuevoEstado, idUsuario)) {
            res.status(403).json({error: `WARNING: Usuario no tiene permiso para setear el estado ${nuevoEstado} en el pedido.`});
            return false;
        }

        if(!PedidosService.constructor().puedePasarAEstado(idPedido, nuevoEstado)) {
            res.status(404).json({error: "ERROR: Pedido no puede pasar al estado solicitado."})
            return false;
        }

        return true;
    }
}

const cambioEstadoPedidoSchema = z.object({
    idUsuario: z.string(),
    nuevoEstado: z.enum(["PENDIENTE","CONFIRMADO", "EN_PREPARACION","CANCELADO","ENVIADO","ENTREGADO"]),
    motivo: z.string(),
})
