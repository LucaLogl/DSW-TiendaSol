import {Validator} from "../validation/Validator.js";
import {Mapper} from "./Mapper.js";
import { usuariosService } from "../services/factories/ServiceFactory.js";
import {direccionEntregaSchema, usuarioSchema} from "./Schemas.js";
import * as querystring from "node:querystring";


export class UsuariosController {
    constructor() {
        this.mapper = new Mapper();
        this.validator = new Validator();
        this.usuariosService = usuariosService;
    }

    crearUsuario = (req, res, next) => {
        const body = req.body;

        const data = this.mapper.schemaOf(body, usuarioSchema);

        this.validator.checkBodyCrearUsuario(data)
            .then(() => {
                return this.usuariosService.crearUsuario(data);
            })
            .then(usuario => {
                res.status(201).json(usuario);
            })
            .catch(error => {
                next(error);
            });
    };

    getPedidosDeUsuario = (req, res, next) => {

        const idUsuario = req.params.id;
        const estado = req.query.estado;

        this.validator.checkObtenerPedidosUsuario(idUsuario)
            .then(() => {
                return this.usuariosService.obtenerPedidosDeUsuario(idUsuario, estado);
            })
            .then(pedidosUsuario => res.status(200).json(pedidosUsuario))
            .catch(error => {
                next(error);
            });

    }

    obtenerNotificacionesDeUsuario = (req, res, next) => {
        const idUsuario = req.params.idUsuario;

        const estadoLeidaQuery = req.query.leida;

        let estadoLeidaFiltro = null;

        // Convertir la string del query parameter a booleano, si está presente.
        if (estadoLeidaQuery !== undefined) {
            estadoLeidaFiltro = estadoLeidaQuery.toLowerCase() === 'true';
        } else estadoLeidaFiltro = false;
        //si es undefined, trae las no leidas por defecto

        this.validator.checkObtenerNotiUsuario(idUsuario)
            // El Service recibe el ID y el filtro booleano (true/false/null)
            .then(() => this.usuariosService.obtenerNotisUsuario(idUsuario, estadoLeidaFiltro))
            .then(notificaciones => res.status(200).json(notificaciones))
            .catch(error => next(error));
    }

    obtenerProductosVendedor = (req, res, next) => {
        const idVendedor = req.params.idVendedor;
        const {
            search,
            minPrice,
            maxPrice,
            page,
            limit, //size pag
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
            .then(() => this.usuariosService.obtenerPorVendedor(filtros, pageNumber, sizeNumber, sort))
            .then(resultado => res.status(200).json(resultado))
            .catch(error => next(error));

    }

    obtenerVendedor = (req, res, next) => {
        const {nombre} = req.query;

        const filtros = {
            nombreVendedor: nombre
        };

        const pageNumber = page ? Number(page) : undefined;
        const sizeNumber = limit ? Number(limit) : undefined;

        this.usuariosService.obtenerPorNombre(filtros, pageNumber, sizeNumber, sort)
            .then(resultado => res.status(200).json(resultado))
            .catch(error => next(error));
    };

    obtenerUsuarioPorID = (req, res, next) => {
        const idUsuario = req.params.idUsuario;

        this.usuariosService.obtenerPor(idUsuario)
            .then(usuario => res.status(200).json(usuario))
            .catch(error => next(error));
    }



    obtenerTodosLosVendedores = (req, res, next) => {
        this.usuariosService.obtenerTodos("VENDEDOR")
            .then(vendedores => res.status(200).json(vendedores))
            .catch(error => next(error));
    }

    obtenerVendedores(req, res) {
        const {nombre} = req.query;

        let filtros;

        if (!nombre) {
            filtros={};
        } else {
            filtros = {nombreVendedor: nombre};
        }

        this.usuariosService.obtenerPorNombre(filtros)
            .then(resultado => res.status(200).json(resultado))
            .catch(error => next(error));
    }

    cambiarDireccionUsuario = (req, res, next) => {
        const idUsuario = req.params.idUsuario;
        const nuevaDireccion = req.body.direccion;

        const data = this.mapper.schemaOf(nuevaDireccion, direccionEntregaSchema);

        this.usuariosService.cambiarDireccion(idUsuario, data)
            .then(usuarioActualizado => res.status(200).json(usuarioActualizado))
            .catch(error => next(error));
    }

}