import express from "express";
import swaggerUiExpress from "swagger-ui-express";
import { readFile } from "node:fs/promises";


export function additionalRoutes() {

    const router = express.Router();

    readFile(new URL("../docs/api-pedidos.json", import.meta.url))
        .then(data => {
            const swaggerDocument = JSON.parse(data.toString());
            router.use("/api-pedidos", swaggerUiExpress.serve);
            router.get("/api-pedidos", swaggerUiExpress.setup(swaggerDocument));
        })
        .catch(err => {
            throw new Error("No se pudo cargar la documentación de la API, error: " + err.message);
        })

    readFile(new URL("../docs/api-productos.json", import.meta.url))
        .then(data => {
            const swaggerDocument = JSON.parse(data.toString());
            router.use("/api-productos", swaggerUiExpress.serve);
            router.get("/api-productos", swaggerUiExpress.setup(swaggerDocument));
        })
        .catch(err => {
            throw new Error("No se pudo cargar la documentación de la API, error: " + err.message);
        })

    readFile(new URL("../docs/api-usuarios.json", import.meta.url))
        .then(data => {
            const swaggerDocument = JSON.parse(data.toString());
            router.use("/api-usuarios", swaggerUiExpress.serve);
            router.get("/api-usuarios", swaggerUiExpress.setup(swaggerDocument));
        })
        .catch(err => {
            throw new Error("No se pudo cargar la documentación de la API, error: " + err.message);
        })

    readFile(new URL("../docs/api-notificaciones.json", import.meta.url))
        .then(data => {
            const swaggerDocument = JSON.parse(data.toString());
            router.use("/api-notificaciones", swaggerUiExpress.serve);
            router.get("/api-notificaciones", swaggerUiExpress.setup(swaggerDocument));
        })
        .catch(err => {
            throw new Error("No se pudo cargar la documentación de la API, error: " + err.message);
        })


    //Health check
    router.get("/health-check", (req, res) => {
        res.status(200).send("OK");
    });

    return router;
}


