import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {Producto} from "../../domain/Producto.js";
import {ProductoDTO} from "../../presentation/ProductoDTO.js";

export class ProductosService {

    constructor(usuariosService) {

        this.productosRepository = ProductosRepository.instance();
        this.defaultPage = 0;
        this.defaultSize = 10;
        this.usuariosService = usuariosService;


    }
/*
    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }*/

    existeProducto(idProducto) {
        return this.productosRepository.existe(idProducto);
    }

    obtenerPorID(idProducto) {
        return this.productosRepository.obtenerPorID(idProducto)
            .then(producto => producto);
    }

    obtenerProductoPorID(idProducto) {
        return this.productosRepository.obtenerPorID(idProducto)
            .then(producto => {
                if (!producto) throw new Error('Producto no encontrado');
                return this.toDTO(producto);
            })

    }

    crearProducto(body) {
        return this.obtenerUsuario(body.vendedor)
            .then(vendedor => {
                const nuevoProducto = new Producto(
                    vendedor.id,
                    body.nombre,
                    body.descripcion,
                    body.categorias,
                    body.precio,
                    body.moneda,
                    body.stock,
                    body.imagenes
                );
                return this.productosRepository.agregar(nuevoProducto)
                    .then(producto => producto );
            });

    }

    toDTO(producto) {
        return new ProductoDTO(producto);
    }


    obtenerUsuario(id) {
        return this.usuariosService.obtenerPor(id);
    }

    actualizarStock(items) {
        items.forEach(item => {
            item.actualizarStock();
        });
        const productos = items.map(item => item.producto);
        return this.productosRepository.actualizarStock(productos);

    }

    obtenerPorVendedor(filtros, pageNumber, sizeNumber, sort) {
        pageNumber = pageNumber ?? this.defaultPage;
        sizeNumber = sizeNumber ?? this.defaultSize;

        return this.productosRepository
            .obtenerProductosDeVendedor(filtros, pageNumber, sizeNumber, sort)
            .then(productos => {
                // Array de promesas para convertir cada producto a DTO
                const dtoPromises = productos.map(producto => this.toDTO(producto));

                // Esperamos a que todas las promesas se resuelvan
                return Promise.all(dtoPromises)
                    .then(productosDTO => {
                        const totalProductos = productosDTO.length;
                        return {
                            productos: productosDTO,
                            metadata: {
                                page: pageNumber === 0 ? 1 : pageNumber,
                                size: sizeNumber,
                                totalResults: totalProductos,
                                totalPages: Math.ceil(totalProductos / sizeNumber)
                            }
                        };
                    });
            });
    }

    contarProductosVendidosPor(idUsuario) {
        return this.productosRepository.contarProductosVendidos(idUsuario)
            .then(cantidad => cantidad);
    }

    contarProductosActivosPor(idUsuario) {
        return this.productosRepository.contarProductosActivos(idUsuario)
            .then(cantidad => cantidad);
    }

    obtenerProductosMasVendidos () {
        return this.productosRepository.obtenerProductosMasVendidos()
            .then(productos => {
                const dtoPromises = productos.map(producto => this.toDTO(producto));
                return Promise.all(dtoPromises)
                    .then(productosDTO => {
                        return productosDTO;
                    });
            });
    }

    /*import { ProductoModel } from "../domain/Producto.js";

obtenerProductosMasVendidos() {
    return this.productosRepository.obtenerProductosMasVendidos()
        .then(async (productos) => {
            // 🔹 Hacemos populate aquí usando el modelo Mongoose
            const productosPopulados = await ProductoModel.populate(productos, {
                path: "vendedor",
                select: "nombre email telefono", // campos que quieras del vendedor
            });

            // 🔹 Convertimos a DTO
            const dtoPromises = productosPopulados.map(p => this.toDTO(p));
            return Promise.all(dtoPromises);
        });
}
*/
}



