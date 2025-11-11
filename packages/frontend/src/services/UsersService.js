import axios from 'axios';
import {id} from "zod/v4/locales";

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const getUserData = () => {
    return 1;
};

export const getUser = (id) => {
    return axios
        .get(`${API_BASE_URL}/usuarios/${id}`)
        .then((response) => response.data)
        .catch(error => {
            console.error(`Error al obtener el vendedor ${id}:`, error);
            throw error;
        });
};

export const getUserMock = (id) => {
    return axios
        .get(`${API_BASE_URL}/usuarios/69078396ddf6032d0d2268a5`)
        .then((response) => response.data)
        .catch(error => {
            console.error(`Error al obtener el vendedor ${id}:`, error);
            throw error;
        });
}


export const createUser = (formData) => {

    const userRole = formData.tipo?.toLowerCase() + 'es';

    return axios.post(`${API_BASE_URL}/usuarios/${userRole}`, formData, {
        headers: {  "Content-Type": "application/json" }
    })
        .then((response) => response.data)
        .catch((error) => {
            console.error('Error al crear el usuario:', error);
            throw error;
        });
};

export const getAllVendedores = () => {

    return axios.get(`${API_BASE_URL}/usuarios/vendedores`)
        .then((response) => response.data)
        .catch((error) => {
            console.error('Error al obtener los vendedores:', error);
            throw error;
        });
};

export const obtenerPedidosDe = (id, estado) => {
    const params = estado ? { estado: estado.toUpperCase() } : {};
    const url = `${API_BASE_URL}/usuarios/${id}/pedidos`;

    console.log("Llamando a la URL:", url, "con params:", params);

    return axios.get(url, { params })
        .then((response) => response.data)
        .catch((error) => {
            console.error(`Error al obtener los pedidos del usuario ${id}:`, error);
            throw error;
        });
}

export const cambiarDireccionUsuario = (idUsuario, nuevaDireccion) => {
    console.log(nuevaDireccion);
    return axios.patch(`${API_BASE_URL}/usuarios/${idUsuario}/direccion`, nuevaDireccion, {
        headers: { "Content-Type": "application/json" }
    })
        .then((response) => response.data)
        .catch((error) => {
            console.error(`Error al cambiar la dirección del usuario ${idUsuario}:`, error);
            throw error;
        });
}