// src/features/search/services/productosApi.js
import apiClient from '../../../services/api';

const BASE_PATH = '/productos';
const STORE_PATH = '/tiendas'; // CAMBIAR CUANDO NATI HAGA EL ENPOINT

export const productosApi = {

    obtenerPorVendedor: async (idVendedor, params = {}) => {
        try {
            return await apiClient.get(`${BASE_PATH}/vendedor/${idVendedor}`, params);
        } catch (error) {
            console.error('Error en obtenerPorVendedor:', error);
            throw error;
        }
    },

    obtenerTiendaPorVendedor: async (idVendedor) => {
        try {
            return await apiClient.get(`${STORE_PATH}/vendedor/${idVendedor}`);
        } catch (error) {
            console.error('Error en obtenerTiendaPorVendedor:', error);
            throw error;
        }
    },
};

export default productosApi;