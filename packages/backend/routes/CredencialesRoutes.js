import express from "express";
import {CredencialesController} from "../controller/CredencialesController.js";

export default function credencialesRoutes() {
    const path = "/credenciales";
    const router = express.Router();

    const controller = new CredencialesController();

    router.get(path, controller.obtenerUsuarioPorDimensiones);

    return router;

}

