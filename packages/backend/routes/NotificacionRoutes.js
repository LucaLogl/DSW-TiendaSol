import {NotificacionesController} from "../controller/NotificacionesController.js";
import express from "express";


export default function notificacionesRoutes(){
    const path = "/notificaciones";
    const router = express.Router();

    const controller = NotificacionesController.instance();

    //Marcar Noti como leida
    router.patch(path + "/:idNotificacion", controller.marcarComoLeida)

    return router;
}