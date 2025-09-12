import dotenv from "dotenv"
import express from "express"
import { Server } from "./server.js"

import routes from "./routes/Routes.js"
import {PedidosController} from "./controller/PedidosController";


const app = express()
app.use(express.json())

// Configuramos el puerto con el .env
const port = process.env.PORT || 3000
dotenv.config();

// Se envía al server el puerto
const server = new Server(app, port)

const pedidosController = PedidosController.constructor();

server.setController(PedidosController, pedidosController)

routes.forEach(route => server.addRoute(route))
server.configureRoutes();
server.launch();


app.get("/health-check", (req, res) => {
    res.status(200).send("OK");
})

