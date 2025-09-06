
import express from "express"
import { z } from "zod"
import {PedidosController} from "./controller/PedidosController.js";

const app = express()

app.use(express.json())

app.get("/api/pedidos/:id", PedidosController.constructor().getPedidosDeUsuario)