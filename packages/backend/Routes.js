import express from "express"
import {z} from "zod"
import {PedidoController} from "./controller/PedidoController.js";

const app = express()

app.use(express.json())

app.patch("/api/pedido/:idPedido", PedidoController.constructor().cambiarEstadoPedido);

app.get("/api/pedidos/:id", PedidosController.constructor().getPedidosDeUsuario)