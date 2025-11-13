import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const fetchProductosDeVendedor = (idVendedor, filtros = {}) => {
    return axios
        .get(`${API_BASE_URL}/usuarios/vendedores/${idVendedor}/productos`, { params: filtros })
        .then((response) => {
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


