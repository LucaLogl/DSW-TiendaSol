import express from "express";
import swaggerUiExpress from "swagger-ui-express";
import { readFile } from "node:fs/promises";

export function additionalRoutes() {
    const router = express.Router();

    // Lista de archivos y prefijos
    const docsInfo = [
        { path: "../docs/api-pedidos.json", prefix: "Pedidos" },
        { path: "../docs/api-productos.json", prefix: "Productos" },
        { path: "../docs/api-usuarios.json", prefix: "Usuarios" },
        { path: "../docs/api-notificaciones.json", prefix: "Notificaciones" }
    ];

    // Leemos todos los JSON
    const readPromises = docsInfo.map(doc => readFile(new URL(doc.path, import.meta.url)));

    Promise.all(readPromises)
        .then(files => {
            const combinedSwagger = {
                openapi: "3.0.0",
                info: {
                    title: "API Combinada",
                    version: "1.0.0"
                },
                paths: {},
                components: { schemas: {} }
            };

            files.forEach((fileData, index) => {
                const doc = JSON.parse(fileData.toString());
                const prefix = docsInfo[index].prefix;

                // Prefijar y combinar paths
                Object.keys(doc.paths).forEach(path => {
                    const newPath = `/${prefix.toLowerCase()}${path}`;
                    const pathItem = JSON.parse(JSON.stringify(doc.paths[path])); // deep copy

                    // Actualizar $ref en request y response
                    Object.values(pathItem).forEach(op => {
                        // Parameters
                        if (op.parameters) {
                            op.parameters.forEach(param => {
                                if (param.schema && param.schema.$ref) {
                                    const refName = param.schema.$ref.split("/").pop();
                                    param.schema.$ref = `#/components/schemas/${prefix}_${refName}`;
                                }
                            });
                        }

                        // RequestBody
                        if (op.requestBody && op.requestBody.content) {
                            Object.values(op.requestBody.content).forEach(media => {
                                if (media.schema && media.schema.$ref) {
                                    const refName = media.schema.$ref.split("/").pop();
                                    media.schema.$ref = `#/components/schemas/${prefix}_${refName}`;
                                }
                            });
                        }

                        // Responses
                        if (op.responses) {
                            Object.values(op.responses).forEach(resp => {
                                if (resp.content) {
                                    Object.values(resp.content).forEach(media => {
                                        if (media.schema && media.schema.$ref) {
                                            const refName = media.schema.$ref.split("/").pop();
                                            media.schema.$ref = `#/components/schemas/${prefix}_${refName}`;
                                        }
                                    });
                                }
                            });
                        }
                    });

                    combinedSwagger.paths[newPath] = pathItem;
                });

                // Prefijar y combinar components.schemas
                if (doc.components && doc.components.schemas) {
                    Object.keys(doc.components.schemas).forEach(name => {
                        combinedSwagger.components.schemas[`${prefix}_${name}`] = doc.components.schemas[name];
                    });
                }
            });

            // Montar un único Swagger UI
            router.use("/api-docs", swaggerUiExpress.serve, swaggerUiExpress.setup(combinedSwagger));
        })
        .catch(err => {
            console.error("Error al cargar la documentación combinada:", err.message);
        });

    // Health check
    router.get("/health-check", (req, res) => res.status(200).send("OK"));

    return router;
}
