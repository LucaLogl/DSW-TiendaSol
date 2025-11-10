import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const obtenerPedidoPorID = (id) => {

    return axios.get(`${API_BASE_URL}/pedidos/${id}`)
        .then((response) => response.data)
        .catch((error) => {
            console.error(`Error al obtener el pedido ${pedidoId}:`, error);
            throw error;
        });
}