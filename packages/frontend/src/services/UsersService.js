import {mockUsuarios} from '../mockData/Usuario.js';

export const getUserData = (id) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(mockUsuarios.find(user => user.id === Number(id)));
        }, 500);
    });
}