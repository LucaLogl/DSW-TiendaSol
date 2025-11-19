import { Repository } from "./Repository.js";
import {ProductoModel} from "../domain/Producto.js";

export class ProductosRepository extends Repository {

    constructor() {
        super();
        this.productos;
        this.model = ProductoModel;
        this.defaultPage = 0;
        this.defaultSize = 10
    }

    static instance() {
        this._singleton ||= new this();
        return this._singleton;

    }

    actualizarStock(productos) {

        if (!productos || productos.length === 0) return Promise.resolve();

        const bulkOps = productos.map(producto => ({
            updateOne: {
                filter: {_id: producto._id},
                update: {
                    $set: {
                        stock: producto.stock,
                        fechaModificacion: new Date()
                    }
                }
            }
        }));

        return this.model.bulkWrite(bulkOps);
    }


    obtenerProductosDeVendedor(parametros, page, size, sorts) {
        return this.filtrarProductos(parametros)
            .then(productos => {
                const totalResults = productos.length;
                return this.ordernarProductos(productos, sorts)
                    .then(sorted => this.paginarResultado(Promise.resolve(sorted), page, size))
                    .then(productos => [productos, totalResults]);
            });
    }



    ordernarProductos(productos, sort) {
        if (sort == null || sort === undefined) sort = "";
        else sort = sort.replace(/^"+|"+$/g, '');
        if (sort === "precio_asc") {
            // Sort ascending by precio
            return Promise.resolve(productos.sort((a, b) => a.precio - b.precio));
        } else if (sort === "precio_desc") {
            // Sort descending by precio
            return Promise.resolve(productos.sort((a, b) => b.precio - a.precio));
        } else if (sort === "mas_vendido") {
            return Promise.resolve(
                productos.sort((a, b) => {
                    const vendidosA = (a.cantInicial ?? 0) - (a.stock ?? 0);
                    const vendidosB = (b.cantInicial ?? 0) - (b.stock ?? 0);
                    return vendidosB - vendidosA;
                })
            );
        }
        return Promise.resolve(productos);
    }


    paginarResultado(query, page, size) {
        return query.then(arr =>
            arr.slice(page * size, (page + 1) * size)
        );
    }


    filtrarProductos({vendedor, term, minPrecio, maxPrecio, moneda}) {
        let filtrado = {};
        if (vendedor) filtrado.vendedor = vendedor;

        if (moneda !== undefined && moneda !== null && moneda !== "") filtrado.moneda = moneda;

        if (term) {
            term = term.replace(/^"+|"+$/g, '');
            filtrado.$or = [
                {nombre: {$regex: term, $options: 'i'}},
                {categorias: {$in: [term]}},
                {descripcion: {$regex: term, $options: 'i'}}
            ];
        }

        if (minPrecio !== undefined || maxPrecio !== undefined) {
            filtrado.precio = {};
            if (minPrecio !== undefined) filtrado.precio.$gte = minPrecio;
            if (maxPrecio !== undefined) filtrado.precio.$lte = maxPrecio;
        }

        return this.model.find(filtrado, null, null)
            .populate('vendedor');
    }


    contarProductosActivos(idUsuario) {
        return this.model.countDocuments({vendedor: idUsuario, activo: true});
    }


    contarProductosVendidos(idUsuario) {
        return this.model.aggregate([
            { $match: { vendedor: idUsuario } },
            { $project: { vendidos: { $subtract: ["$cantInicial", "$stock"] } } },
            { $group: { _id: null, totalVendidos: { $sum: "$vendidos" } } }
        ]).then(result => result.length > 0 ? result[0].totalVendidos : 0);
    }

    obtenerProductosMasVendidos() {
        return this.model.countDocuments({ activo: true })
            .then(totalResults => {
                return this.model.aggregate([
                    { $addFields: { vendidos: { $subtract: ["$cantInicial", "$stock"] } } },
                    { $match: { cantInicial: { $ne: null }, stock: { $ne: null }, activo: true } },
                    { $sort: { vendidos: -1 } },
                    { $limit: 8 },
                    {
                        $lookup: {
                            from: "usuarios",
                            localField: "vendedor",
                            foreignField: "_id",
                            as: "vendedor"
                        }
                    },
                    { $unwind: "$vendedor" },
                    { $project: {
                            _id: 1,
                            vendedor: 1,
                            nombre: 1,
                            descripcion: 1,
                            categorias: 1,
                            precio: 1,
                            moneda: 1,
                            stock: 1,
                            imagenes: 1,
                            fechaAlta: 1,
                            fechaModificacion: 1,
                            activo: 1
                        }}
                ]).then(productos => ({
                    totalResults,
                    count: productos.length,
                    productos
                }));
            });
    }

}




