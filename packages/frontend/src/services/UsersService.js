import {mockUsuarios} from '../mockData/Usuario.js';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const getUserData = (id) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockUsuarios.find(user => user.id === id));
        }, 500);
    });
}

export const getUser = (id) => {
    return axios
        .get(`${API_BASE_URL}/usuarios/${id}`)
        .then((response) => {
            return response.data;
        })
        .catch(error => {
            console.error(`Error al obtener el vendedor ${id}:`, error);
            throw error;
        });
};


export const getAllVendedores = () => {
    //const path=`${API_BASE_URL}/vendedores`;
    //console.log(path);
    return axios.get(`${API_BASE_URL}/usuarios/vendedores`)
        .then((response) => response.data)
        .catch((error) => {
            console.error('Error al obtener los vendedores:', error);
            throw error;
        });
};



