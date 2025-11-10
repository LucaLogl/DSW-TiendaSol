import {productosMock} from "../mockData/Producto.js";
import productosApi from "../features/search/services/productosApi.js";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const obtenerProductos = () => {
    new Promise(resolve => setTimeout(() => resolve(productosMock), 1000));
};

export const obtenerProductoPorId = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const producto = productosMock.find(p => p.id === id);
            if (producto) {
                resolve(producto);
            } else {
                reject(new Error('Producto no encontrado'));
            }
        }, 1000);
    });
}

export const obtenerProductoPorNombre = (searchText = '') =>
    new Promise(resolve =>
        setTimeout(() => {
            const q = String(searchText).toLowerCase();
            resolve(productosMock.filter(v => v.nombre.toLowerCase().includes(q)));
        }, 500)
    );


export const fetchProductosDeVendedor = (idVendedor, filtros = {}) => {
    return axios
        .get(`${API_BASE_URL}/usuarios/vendedores/${idVendedor}/productos`, { params: filtros })
        .then((response) => {
            //console.log("Filtros que se enviarán al backend:", response.data);
            //console.log("Filtros enviados:", filtros);
            console.log("URL que se está llamando:", `${API_BASE_URL}/usuarios/vendedores/${idVendedor}`, filtros);
            return response.data
        })
        .catch((error) => {
            console.error("Error al obtener los productos del vendedor:", error);
            throw error;
        });
};

export const fetchProducto = (idProducto) => {
    return axios
        .get(`${API_BASE_URL}/productos/${idProducto}`)
        .then((response) => response.data)
        .catch((error) => {
            console.error("Error al obtener el producto:", error);
            throw error;
        });
}

export const fetchProductosMasVendidos = () => {
    return axios
        .get(`${API_BASE_URL}/productos/masVendidos`)
        .then((response) => {
            return response.data;
        })
        .catch((error) => {
            console.error("Error al obtener los productos más vendidos:", error);
            throw error;
        });
}

export const crearProducto = (productoData) => {
    return axios
        .post(`${API_BASE_URL}/productos`, productoData)
        .then((response) => response.data)
        .catch((error) => {
            console.error("Error al crear el producto:", error);
            throw error;
        });
};



/*

const fetchProductos =  (idVendedor) => {
        setLoading(true);
        setError(null);
        try {
            const params = {
                search: searchTerm || undefined,
                minPrice: minPrice || undefined,
                maxPrice: maxPrice || undefined,
                page: currentPage,
                limit: limit,
                sort: sortBy
            };

            const data = productosApi.obtenerPorVendedor(idVendedor, params);

            setProductos(data.productos || []);
            setTotalPages(data.metadata?.totalPages || 1);
            setTotalProductos(data.metadata?.totalResults || 0);

        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Error al cargar productos');
        } finally {
            setLoading(false);
        }
    };
 */


