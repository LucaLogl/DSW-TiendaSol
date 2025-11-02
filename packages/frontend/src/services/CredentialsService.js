import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const getUsuarioPorDimensiones = (email, password) => {
    return axios
        .get(`${API_BASE_URL}/credenciales`, {
            params: { email: email, password: password } //!!
        })
        .then((response) => response.data)
        .catch((error) => {
            console.error('Error al obtener usuario por dimensiones:', error);
            throw error;
        });
};