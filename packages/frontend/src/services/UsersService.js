import {mockUsuarios} from '../mockData/Usuario.js';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const getUserData = (id) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockUsuarios.find(user => user.id === Number(id)));
        }, 500);
    });
}

export const getUser = (idVendedor) => {
    return axios.get(`${API_BASE_URL}/usuarios/${idVendedor}`)
        .then(response => response.data)
        .catch(error => {
            console.error('Error al obtener el vendedor:', error);
            throw error;
        });
};

