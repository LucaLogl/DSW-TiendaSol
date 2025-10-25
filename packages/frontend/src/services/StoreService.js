import {vendedoresMock} from "../mockData/Tienda.js";

export const getVendedores = (searchText = '') =>
    new Promise(resolve =>
        setTimeout(() => {
            const q = String(searchText).toLowerCase();
            resolve(vendedoresMock.filter(v => v.nombre.toLowerCase().includes(q)));
        }, 500)
    );
