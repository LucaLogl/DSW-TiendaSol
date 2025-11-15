import request from "supertest";
import express from "express";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

import { ProductosController } from "../controller/ProductosController.js";
import { usuariosService, productosService } from "../services/factories/ServiceFactory.js";
import { UsuariosRepository } from "../repository/UsuariosRepository.js";
import { Usuario } from "../domain/usuario/Usuario.js";
import { TipoUsuario } from "../domain/usuario/TipoUsuario.js";
import { ProductoModel } from "../domain/Producto.js";

let app;
let mongo;

describe("POST /productos (Integración)", () => {
    jest.setTimeout(20000);
    beforeAll(() => {
        return MongoMemoryServer.create()
            .then((server) => {
                mongo = server;
                const uri = mongo.getUri();
                return mongoose.connect(uri, { dbName: "testdb" });
            })
            .then(() => {
                // Express
                app = express();
                app.use(express.json());

                const controller = new ProductosController();

                app.post("/productos", (req, res, next) =>
                    controller.crearProducto(req, res, next)
                );

                app.use((err, req, res, next) => {
                    res.status(400).json({ error: err.message });
                });
            });
    });

    afterAll(() => {
        return mongoose.disconnect()
            .then(() => mongo.stop());
    });

    beforeEach(() => {
        return mongoose.connection.dropDatabase();
    });

    test("debería crear un producto correctamente", () => {

        return UsuariosRepository.instance().agregar(
            new Usuario({
                nombre: "Juan",
                telefono: 1112345678,
                tipo: TipoUsuario.VENDEDOR,
                direccion: {
                    calle: "Falsa",
                    altura: 123,
                    codigoPostal: "1000",
                    ubicacion: { ciudad: "CABA", provincia: "CABA", pais: "ARG" }
                },
                imagenPerfil: ""
            })
        )
            .then((vendedor) => {

                const body = {
                    vendedor: vendedor._id.toString(),
                    nombre: "Producto Test",
                    descripcion: "Descripcion test",
                    categorias: ["Categoria1"],
                    precio: 999,
                    moneda: "PESOS_ARG",
                    stock: 10,
                    imagenes: ["https://example.com/foto.png"]
                };

                // 2. Ejecutar el endpoint real
                return request(app)
                    .post("/productos")
                    .send(body)
                    .expect(201)
                    .then((res) => ({ res, body }));
            })
            .then(({ res, body }) => {
                // 3. Afirmaciones del test
                expect(res.body).toHaveProperty("id");
                expect(res.body.nombre).toBe(body.nombre);

                // 4. Consultar en DB
                return ProductoModel.findOne({ nombre: "Producto Test" })
                    .then((productoEnDB) => {
                        expect(productoEnDB).not.toBeNull();
                        expect(productoEnDB.descripcion).toBe("Descripcion test");
                        expect(productoEnDB.stock).toBe(10);
                        expect(productoEnDB.moneda).toBe("PESOS_ARG");
                    });
            });
    });
});
