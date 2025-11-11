import {Mapper} from "./Mapper.js";
import {productoSchema} from "./Schemas.js";
import {Validator} from "../validation/Validator.js";
import {productosService} from "../services/factories/ServiceFactory.js";

export class ProductosController{
    constructor() {
        this.mapper = new Mapper();
        this.productosService = productosService;
        this.validator = new Validator();
    }

    crearProducto = (req, res, next) => {
        const body = req.body;
        const data = this.mapper.schemaOf(body, productoSchema);
        const idVendedor = data.vendedor;

        console.log("Crear producto request body:", body);

        this.validator.checkBodyCrearProducto(idVendedor)
            .then(() => this.productosService.crearProducto(data))
            .then(producto => res.status(201).json(this.productosService.toDTO(producto)))
            .catch(error => next(error));
    }

    obtenerPorVendedor = (req, res, next) => {
        const idVendedor  = req.params.idVendedor;
        const {
            search,
            minPrice,
            maxPrice,
            page,
            limit,
            sort
        } = req.query;

        const filtros = {
            vendedor: idVendedor,
            term: search,
            minPrecio: minPrice ? Number(minPrice) : undefined,
            maxPrecio: maxPrice ? Number(maxPrice) : undefined
        };
        const pageNumber = page ? Number(page) : undefined;
        const sizeNumber = limit ? Number(limit) : undefined;

        this.validator.checkObtenerProductos(idVendedor)
            .then(() => this.productosService.obtenerPorVendedor(filtros, pageNumber, sizeNumber, sort))
            .then(resultado => res.status(200).json(resultado))
            .catch(error => next(error));
    };

    obtenerProductoPorId = (req, res, next) => {

        const idProducto = req.params.id;

        this.productosService.obtenerProductoPorID(idProducto)
            .then(producto => res.status(200).json(producto))
            .catch(error => next(error));

    }

    obtenerProductosMasVendidos = (req, res, next) => {
        this.productosService.obtenerProductosMasVendidos()
            .then(productos => res.status(200).json(productos))
            .catch(error => next(error));
    }

}