import { useState, useEffect } from 'react';
import './Search.css';
import GridProductos from "../../components/GridProducto/GridProductos";
import ProductSearchBar from "../../components/productsSearchBar/ProductSearchBar";
import StoreProfile from "../../components/storeProfile/StoreProfile";
import { productosApi } from './services/productosApi';

const ProductSearch = ({ idVendedor }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [sortBy, setSortBy] = useState('precio_asc');
    const [currentPage, setCurrentPage] = useState(1);
    const [productos, setProductos] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [totalProductos, setTotalProductos] = useState(0);
    const [tienda, setTienda] = useState(null);
    const [loadingTienda, setLoadingTienda] = useState(false);

    const limit = 6;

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

    const fetchTienda = async () => {
        setLoadingTienda(true);
        try {
            const data = await productosApi.obtenerTiendaPorVendedor(idVendedor);
            setTienda(data);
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
            {/* StoreProfile arriba */}
            {tienda && <StoreProfile store={tienda} />}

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
};

export default ProductSearch;