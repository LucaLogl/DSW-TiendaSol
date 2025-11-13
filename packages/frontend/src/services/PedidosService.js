import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const obtenerPedidoPorID = (id) => {
    return axios.get(`${API_BASE_URL}/pedidos/${id}`)
        .then((response) => response.data)
        .catch((error) => {
            console.error(`Error al obtener el pedido ${id}:`, error);
            throw error;
        });
}

export const realizarPedido = (pedidoData) => {
    return axios.post(`${API_BASE_URL}/pedidos`, pedidoData)
        .then((response) => response.data)
        .catch((error) => {
            console.error("Error al realizar el pedido:", error);
            throw error;
        });
}

export const cambiarEstadoPedido = (idPedido, cambioData) => {
    return axios.patch(`${API_BASE_URL}/pedidos/${idPedido}`, cambioData)
        .then((response) => response.data)
        .catch((error) => {
            console.error(`Error al cambiar el estado del pedido ${idPedido}:`, error);
            throw error;
        });
}
