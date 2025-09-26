import {Mapper} from "./Mapper.js";
import {ProductosService} from "../services/services/ProductosService.js";
import {productoSchema} from "./Schemas.js";
import {Validator} from "../validation/Validator.js";

export class ProductosController{
    constructor() {
        this.mapper = new Mapper();
        this.productosService = new ProductosService();
        this.validator = new Validator();
    }

    crearProducto = (req, res, next) => {
        try {
            const body = req.body;
            const data = this.mapper.schemaOf(body, productoSchema);
            const idVendedor = Number(data.vendedor);

            this.validator.checkBodyCrearProducto(idVendedor);

            const producto = this.productosService.crearProducto(data);
            // dto
            res.status(201).json(producto);

        }
        catch (error) {
            next(error);
        }
    }
}