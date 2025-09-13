import express from "express";
import dotenv from "dotenv";
import routes from "./routes/Routes.js"
import {errorHandler} from "./middlewares/ErrorHandler.js";
import {PedidosController} from "./controller/PedidosController.js";
import {Usuario} from "./domain/usuario/Usuario.js";
import {UsuariosRepository} from "./repository/UsuariosRepository.js";

// Load the appropriate .env file based on NODE_ENV
const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.dev';
dotenv.config({ path: envFile });

console.log(`Environment: ${process.env.NODE_ENV}`);
console.log(`API Base URL: ${process.env.API_BASE_URL}`);

const PORT = process.env.PORT;
const app = express();

app.use(express.json());

// Register all routes with the app
/*
routes.forEach(route => {
    app.use(route);
});
*/
const vendedor=new Usuario("1", "Juan", "juan@gmail.com", "010101010", "VENDEDOR");
const comprador = new Usuario(
    "2",
    "Ana Compradora",
    "ana@compras.com",
    "9988776655",
    "COMPRADOR"
);

const repoUsuarios = new UsuariosRepository()
repoUsuarios.agregarUsuario(vendedor); repoUsuarios.agregarUsuario(comprador)
//Health check
app.get("/health-check", (req, res) => {
    res.status(200).send("OK");
})
const controller = new PedidosController();
app.post("/pedidos", controller.crearPedido);

// Register the error handler after all routes
app.use(errorHandler);

// Start the server once
app.listen(PORT, () => {
    console.log(`Listening on ${PORT}`);
});


