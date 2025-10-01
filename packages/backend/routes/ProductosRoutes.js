import express from "express";
import {ProductosController} from "../controller/ProductosController.js";

export default function productosRoutes(){
    const path = "/productos";
    const router = express.Router();

    const controller = new ProductosController();

    //Crear un producto
    router.post(path, controller.crearProducto)

    //Obtener un pedido por Vendedo
    //router.get(path+"/vendedor/:idVendedor", controller.obtenerPorVendedor)


    return router;
}