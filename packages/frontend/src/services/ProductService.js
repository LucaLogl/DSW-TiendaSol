import {productosMock} from "../mockData/Producto.js";

export const obtenerProductos = () => {
    new Promise(resolve => setTimeout(() => resolve(productosMock), 1000));
};

export const obtenerProductoPorId = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const producto = productosMock.find(p => p.id === id);
            if (producto) {
                resolve(producto);
            } else {
                reject(new Error('Producto no encontrado'));
            }
        }, 1000);
    });
}