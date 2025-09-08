import {PedidosController} from "../controller/PedidosController";
import express from "express";

const path = "/pedidos";

export default function pedidosRoutes(){
    const router = express.Router();
    const controller = PedidosController.constructor();

    //Crear un pedido
    router.post(path, controller.crearPedido)
    //Obtener un pedido por ID
    router.get(path+"/:id", controller.obtenerPorID)

    return router;
}

/*
export default function pedidosRoutes(getController){
    const router = express.Router();

    //Crear un pedido
    router.post(path, getController(PedidosController).crearPedido)
    //Obtener un pedido por ID
    router.get(path+"/:id", getController(PedidosController).obtenerPorID)

    return router;
}
*/