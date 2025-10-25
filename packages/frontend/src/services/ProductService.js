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

export const obtenerProductoPorNombre = (searchText = '') =>
    new Promise(resolve =>
        setTimeout(() => {
            const q = String(searchText).toLowerCase();
            resolve(productosMock.filter(v => v.nombre.toLowerCase().includes(q)));
        }, 500)
    );



/*
para cuando debamos integrarlo con el backend
const fetchProductos = async () => {
        setLoading(true);
        setError(null);

        try {
            const params = {
                search: searchTerm || undefined,
                minPrice: minPrice || undefined,
                maxPrice: maxPrice || undefined,
                page: currentPage,
                limit,
                sort: sortBy
            };

            const data = await productosApi.obtenerPorVendedor(idVendedor, params);

            setProductos(data.productos || []);
            setTotalPages(data.metadata?.totalPages || 1);
            setTotalProductos(data.metadata?.totalResults || 0);

        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Error al cargar productos');
        } finally {
            setLoading(false);
        }
    };
 */


