import { useState, useEffect } from 'react';
import './Search.css';
import GridProductos from "../../components/productSearch/GridProducto/GridProductos";
import ProductSearchBar from "../../components/productSearch/productsSearchBar/ProductSearchBar";
import StoreProfileCard from "../../components/commons/storeProfile/StoreProfileCard.jsx";
import {useParams} from "react-router-dom";
import {fetchProductosDeVendedor} from "../../services/ProductService.js";
import {getUser} from "../../services/UsersService.js";

const ProductSearch = () => {
    const { idVendedor } = useParams();

    const [searchTerm, setSearchTerm] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [moneda, setMoneda] = useState('');
    const [sortBy, setSortBy] = useState('precio_asc');
    const [limit] = useState(6);
    const [currentPage, setCurrentPage] = useState(0);

    const [productos, setProductos] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [totalProductos, setTotalProductos] = useState(0);
    const [tienda, setTienda] = useState(null);
    const [loadingTienda, setLoadingTienda] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchVendedor = () => {
        setLoadingTienda(true);

        getUser(idVendedor) //falta el mail
            .then((data) => setTienda(data))
            .catch((err) => console.error("Error al cargar vendedor:", err))
            .finally(() => setLoadingTienda(false));
    };


    const fetchProductos = () => {
        setLoading(true);

        const filtros = {};
        if (searchTerm) filtros.search = searchTerm;
        if (minPrice) filtros.minPrice = Number(minPrice);
        if (maxPrice) filtros.maxPrice = Number(maxPrice);
        if (moneda) filtros.moneda = moneda;
        if (sortBy) filtros.sort = sortBy;
        filtros.page = currentPage;
        filtros.limit = limit;

        fetchProductosDeVendedor(idVendedor, filtros)
            .then((data) => {
                setProductos(data.productos || []);
                setTotalPages(data.metadata?.totalPages || 0);
                setTotalProductos(data.metadata?.totalResults || 0);
            })
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    };


    useEffect(() => {
        if (!idVendedor) return;
        fetchVendedor();
        fetchProductos();
    }, [idVendedor]);

    useEffect(() => {
        if (!idVendedor) return;
        const timeout = setTimeout(fetchProductos, 500);
        return () => clearTimeout(timeout);
    }, [idVendedor, searchTerm, minPrice, maxPrice, moneda, sortBy, currentPage]);

    return (
        <div className="productos-search-container">

            {tienda && <StoreProfileCard user={tienda} />}
            <ProductSearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                minPrice={minPrice}
                setMinPrice={setMinPrice}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                sortBy={sortBy}
                setSortBy={setSortBy}
                moneda={moneda}
                setMoneda={setMoneda}
                loading={loading}
                totalProductos={totalProductos}
                error={error}
                fetchProductos={fetchProductos}
            />

            <div className={"grid-container"}>
                <GridProductos
                    productos={productos}
                    loading={loading}
                    error={error}
                    totalPages={totalPages}
                    currentPage={currentPage}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    );
};


/*
*     const fetchProductos = async () => {
        setLoading(true);
        setError(null);

        try {
            const params = {
                search: searchTerm?.toLowerCase() || "",
                minPrice: minPrice || 0,
                maxPrice: maxPrice || Infinity,
                page: currentPage || 1,
                limit: limit || 10,
                sort: sortBy || null,
            };

            // simulamos delay de red
            const data = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    try {
                        // Filtrado
                        let filtered = productosMock.filter((p) => {
                            const matchesSearch =
                                !params.search ||
                                (p.vendedor === parseInt(idVendedor) && (
                                p.nombre.toLowerCase().includes(params.search) ||
                                p.titulo.toLowerCase().includes(params.search) ||
                                p.descripcion.toLowerCase().includes(params.search) ||
                                p.categorias.some((c) =>
                                    c.toLowerCase().includes(params.search)
                                )
                            ));

                            const matchesPrice =
                                p.precio >= params.minPrice && p.precio <= params.maxPrice;

                            return matchesSearch && matchesPrice;
                        });

                        // Ordenamiento
                        if (params.sort === "priceAsc") {
                            filtered.sort((a, b) => a.precio - b.precio);
                        } else if (params.sort === "priceDesc") {
                            filtered.sort((a, b) => b.precio - a.precio);
                        } else if (params.sort === "nameAsc") {
                            filtered.sort((a, b) => a.nombre.localeCompare(b.nombre));
                        } else if (params.sort === "nameDesc") {
                            filtered.sort((a, b) => b.nombre.localeCompare(a.nombre));
                        }

                        // Paginación
                        const startIndex = (params.page - 1) * params.limit;
                        const paginated = filtered.slice(
                            startIndex,
                            startIndex + params.limit
                        );

                        // Simulación de respuesta
                        resolve({
                            productos: paginated,
                            metadata: {
                                totalPages: Math.ceil(filtered.length / params.limit),
                                totalResults: filtered.length,
                            },
                        });
                    } catch (error) {
                        reject({ message: "Error al procesar productos mockeados" });
                    }
                }, 800);
            });

            // Actualizamos el estado igual que la API real
            setProductos(data.productos || []);
            setTotalPages(data.metadata?.totalPages || 1);
            setTotalProductos(data.metadata?.totalResults || 0);
        } catch (err) {
            console.error(err);
            setError(
                err.response?.data?.message ||
                err.message ||
                "Error al cargar productos mockeados"
            );
        } finally {
            setLoading(false);
        }
    };

    const fetchTienda = async () => {
        setLoadingTienda(true);
        try {

          //  const data = await productosApi.obtenerTiendaPorVendedor(idVendedor);
            getVendedorById(idVendedor).then((data) => setTienda(data));

            /*setTienda(    {
                "id": 2,
                "nombre": "Lio Messi2",
                "initials": "LM",
                "email": "lmessi@gmail.com",
                "telefono": 123456789,
                "tipo": "VENDEDOR",
                "location": "Argentina",
                "stats": {
                    "totalSales": 1500,
                    "activeProducts": 300,
                    "rating": 4.9
                }
            });

} catch (err) {
    console.error("Error al cargar datos de la tienda:", err);
} finally {
    setLoadingTienda(false);
}
};

useEffect(() => {
    fetchTienda();
}, [idVendedor]);

useEffect(() => {
    const delayDebounce = setTimeout(() => fetchProductos(), 500);
    return () => clearTimeout(delayDebounce);
}, [searchTerm, minPrice, maxPrice, sortBy, currentPage, idVendedor]);

useEffect(() => {
    if (currentPage !== 1) setCurrentPage(1);
}, [searchTerm, minPrice, maxPrice, sortBy]);

return (
    <div className="productos-search-container">

        {tienda && <StoreProfileCard store={tienda} />}
        <ProductSearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            minPrice={minPrice}
            setMinPrice={setMinPrice}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            sortBy={sortBy}
            setSortBy={setSortBy}
            loading={loading}
            totalProductos={totalProductos}
            error={error}
            fetchProductos={fetchProductos}
        />

        <GridProductos
            productos={productos}
            loading={loading}
            error={error}
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
        />
    </div>
);
*/
export default ProductSearch;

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