import {mockUsuarios} from "../mockData/Usuario.js";

export const getVendedores = (searchText = '') =>
    new Promise(resolve =>
        setTimeout(() => {
            const q = String(searchText).toLowerCase();
            resolve(
                mockUsuarios.filter(
                    v => v.tipo === "vendedor" && v.nombre.toLowerCase().includes(q)
                )
            );
        }, 500)
    );

export const getVendedorById = (id) =>
    new Promise((resolve, reject) =>
        setTimeout(() => {
            const tienda = mockUsuarios.find(v => v.id === parseInt(id));
            if (tienda) {
                resolve(tienda);
            } else {
                reject(new Error('Tienda no encontrada'));
            }
        }, 500)
    );

