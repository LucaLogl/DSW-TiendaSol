import express from "express";
import {ProductosController} from "../controller/ProductosController.js";

export default function productosRoutes(){
    const path = "/productos";
    const router = express.Router();

    const controller = new ProductosController();

    //Crear un producto
    router.post(path, controller.crearProducto)

    //obtener productos mas vendidos
    router.get(path + "/masVendidos", controller.obtenerProductosMasVendidos);

    //obtener producto por id
    router.get(path + "/:id", controller.obtenerProductoPorId);




    return router;
}