import {PedidosService} from "../services/PedidosService.js";

export class PedidosController {

    constructor() {
        if (PedidosController.instance) {
            return PedidosController.instance;
        }
        PedidosController.instance = this;
    }

    getPedidosDeUsuario(req, res) {

        const idUsuario = req.params.idUsuario;

        const pedidosUsuario = PedidosService.constructor().obtenerPedidosDeUsuario(idUsuario);

        if(pedidosUsuario == null) {
            res.status(404).json({error: "ERROR: Usuario inexistente"}); 
            return;
        }
        res.status(200).json(pedidosUsuario);
    }

}
