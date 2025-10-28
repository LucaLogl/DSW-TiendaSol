import {ProductosRepository} from "../../repository/ProductosRepository.js";
import {Producto} from "../../domain/Producto.js";
import {ProductoDTO} from "../../presentation/ProductoDTO.js";

export class ProductosService{

    constructor() {

        this.productosRepository = ProductosRepository.instance();
        this.defaultPage = 0;
        this.defaultSize = 10;
    }

    static instance(){
        this._singleton ||= new this();
        return this._singleton;
    }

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
            });
    }

    crearProducto(body) {
        return this.obtenerUsuario(body.vendedor)
            .then(vendedor => {
                const nuevoProducto = new Producto(
                    vendedor,
                    body.nombre,
                    body.titulo,
                    body.descripcion,
                    body.categorias,
                    body.precio,
                    body.moneda,
                    body.stock,
                    body.imagenes,
                    //body.archivos ??
                );
                return this.productosRepository.agregar(nuevoProducto)
                    .then(producto => producto );
            });

    }

    toDTO(producto) {
        this.obtenerUsuario(producto.vendedor).then(usuario =>  new ProductoDTO(producto, usuario));
    }

    obtenerUsuario(id) {
        return usuariosService.obtenerUsuario(id);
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

        return this.productosRepository.obtenerProductosDeVendedor(filtros, pageNumber, sizeNumber, sort)
            .then(productos => {
                const productosDTO = productos.map(producto => this.toDTO(producto));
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
    }
}

