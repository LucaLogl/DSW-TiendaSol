import axios from 'axios';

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
    const userRole = formData.get('tipo')?.toLowerCase() + 'es';

    return axios.post(`${API_BASE_URL}/usuarios/${userRole}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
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
