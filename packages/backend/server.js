import express from "express";
import dotenv from "dotenv";
import routes from "./routes/Routes.js"
import {errorHandler} from "./middlewares/ErrorHandler.js";
import {PedidosController} from "./controller/PedidosController.js";
import {Usuario} from "./domain/usuario/Usuario.js";
import {UsuariosRepository} from "./repository/UsuariosRepository.js";
import {Producto} from "./domain/Producto.js";
import {ProductosRepository} from "./repository/ProductosRepository.js";
import pedidosRoutes from "./routes/PedidosRoutes.js";
import {PedidosRepository} from "./repository/PedidosRepository.js";
import {EstadoPedidosService} from "./services/services/EstadoPedidosService.js";

// Load the appropriate .env file based on NODE_ENV
const envFile = process.env.NODE_ENV === 'production' ? 'packages/backend/.env.production' : 'packages/backend/.env.dev';
dotenv.config({ path: envFile });

console.log(`Environment: ${process.env.NODE_ENV}`);

const PORT = process.env.PORT;
const app = express();

app.use(express.json());

routes.forEach(route => {
    app.use(route);
});

//Health check
app.get("/health-check", (req, res) => {
    res.status(200).send("OK");
});

app.use(errorHandler);


app.listen(PORT, () => {
    console.log(`Listening on ${PORT}`);
});


