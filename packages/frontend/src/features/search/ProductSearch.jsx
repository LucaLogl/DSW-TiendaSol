import { useState, useEffect } from 'react';
import './Search.css';
import GridProductos from "../../components/productSearch/GridProducto/GridProductos";
import ProductSearchBar from "../../components/productSearch/productsSearchBar/ProductSearchBar";
import StoreProfileCard from "../../components/commons/storeProfile/StoreProfileCard.jsx";
import {useParams} from "react-router-dom";
import {fetchProductosDeVendedor} from "../../services/ProductService.js";
import {getUser} from "../../services/UsersService.js";
import Loader from "../../components/commons/Loader/Loader.jsx";

const ProductSearch = () => {
    const { idVendedor } = useParams();

    const [currentPage, setCurrentPage] = useState(0);

    const [productos, setProductos] = useState([]);
    const [totalPages, setTotalPages] = useState(1);
    const [totalProductos, setTotalProductos] = useState(0);
    const [tienda, setTienda] = useState(null);
    const [loadingTienda, setLoadingTienda] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        search: '',
        minPrice: '',
        maxPrice: '',
        moneda: '',
        sort: 'precio_asc',
        page: 0,
        limit: 6
    });

    const setFilter = (key, value, resetPage = true) => {
        setFilters(prev => ({
            ...prev,
            [key]: value,
            ...(resetPage && key !== 'page' ? { page: 0 } : {})
        }));
    };

    const fetchVendedor = () => {
        setLoadingTienda(true);

        getUser(idVendedor) //falta el mail
            .then((data) => setTienda(data))
            .catch((err) => console.error("Error al cargar vendedor:", err))
            .finally(() => setLoadingTienda(false));
    };


    const fetchProductos = () => {
        setLoading(true);
        setError(null);

        fetchProductosDeVendedor(idVendedor, filters)
            .then(data => {
                setProductos(data.productos || []);
                setTotalPages(data.metadata?.totalPages || 1);
                setTotalProductos(data.metadata?.totalResults || 0);
            })
            .catch(err => setError(err.message || "Error al cargar productos"))
            .finally(() => setLoading(false));
    };


    useEffect(() => {
        if (!idVendedor) return;
        fetchVendedor();
    }, [idVendedor]);


    useEffect(() => {
        if (!idVendedor) return;
        fetchProductos();
    }, [idVendedor, filters.page]);

    return (
        <div className="productos-search-container">

            {tienda && <StoreProfileCard user={tienda} />}
            <ProductSearchBar
                filters={filters}
                setFilter={setFilter}
                loading={loading}
                totalProductos={totalProductos}
                error={error}
                fetchProductos={fetchProductos}
            />

            <div className={"grid-container"}>
                {loading ? (
                    <Loader message="Cargando productos..." />
                ) : (
                <GridProductos
                    productos={productos}
                    loading={loading}
                    error={error}
                    totalPages={totalPages}
                    currentPage={currentPage}
                    onPageChange={setCurrentPage}
                />
                )}
            </div>
        </div>
    );
};


export default ProductSearch;
