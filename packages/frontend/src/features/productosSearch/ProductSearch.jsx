import { useState, useEffect, useRef } from 'react';
import './ProductSearch.css';
import GridProductos from "../../components/productSearch/GridProducto/GridProductos";
import {useParams} from "react-router-dom";
import {fetchProductosDeVendedor} from "../../services/ProductService.js";
import {getUser} from "../../services/UsersService.js";
import Loader from "../../components/commons/Loader/Loader.jsx";
import HeaderStore from "../../components/productSearch/headerStore/HeaderStore.jsx";
import {FaSearch} from "react-icons/fa";
import FiltrosProducto from "../../components/productSearch/filtrosProducto/FiltrosProducto.jsx";

const ProductSearch = () => {
    const { idVendedor } = useParams();
    const mainContentRef = useRef(null);

    const [productos, setProductos] = useState([]);
    const [totalProductos, setTotalProductos] = useState(0);
    const [tienda, setTienda] = useState(null);
    const [loadingTienda, setLoadingTienda] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchText, setSearchText] = useState("");
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);

    const [filters, setFilters] = useState({
        search: '',
        minPrice: 0,
        maxPrice: 1000000,
        moneda: '',
        sort: 'precio_asc',
        page: 0,
        limit: 4
    });


    const setFilter = (key, value, resetPage = true) => {
        setFilters(prev => ({
            ...prev,
            [key]: value,
            ...(resetPage && key !== 'page' ? { page: 0 } : {}) // API sigue 0-indexed
        }));

        if (key === 'page') {
            setCurrentPage(value + 1);
        } else if (resetPage) {
            setCurrentPage(1);
        }
    };


    const fetchVendedor = () => {
        setLoadingTienda(true);
        getUser(idVendedor)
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
                setTotalProductos(data.metadata?.totalResults || 0);
                setTotalPages(data.metadata?.totalPages || 0);
                console.log(data);
            })
            .catch(err => setError(err.message || "Error al cargar productos"))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        if (!idVendedor) return;
        fetchVendedor();
    }, [idVendedor]);

    useEffect(() => {
        const searchLayout = document.querySelector('.search-layout');
        if (searchLayout) {
            const headerOffset = 10;
            const elementPosition = searchLayout.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }, [filters.page]);

    useEffect(() => {
        if (!idVendedor) return;
        fetchProductos();

    }, [idVendedor, filters.page, filters.search, filters.minPrice, filters.maxPrice, filters.sort, filters.limit, filters.moneda]);


    useEffect(() => {
        if (mainContentRef.current) {
            mainContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [filters.page]);

    const handlePageChange = (page) => {
        if (page < 1) page = 1;
        if (page > totalPages) page = totalPages;

        setFilter('page', page - 1, false);
    };

    const handleApplyFilters = (newFilters) => {
        setFilters(prev => ({
            ...prev,
            ...newFilters,
            page: 0
        }));
        setCurrentPage(1);

    };


    return (
        <div className="search-page-container">
            {tienda && <HeaderStore tienda={tienda} />}

            <div className="integrated-search">
                <input
                    type="text"
                    className="search-input"
                    placeholder="¿Qué producto quieres buscar?"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && setFilter('search', searchText)}
                />
                <button className="search-btn" onClick={() => setFilter('search', searchText)}>
                    <FaSearch /> Buscar
                </button>
            </div>

            <div className="search-layout">

                <FiltrosProducto
                    filters={filters}
                    onApplyFilters={handleApplyFilters}
                />


                <div className="search-main-content" ref={mainContentRef}>
                    {loading ? (
                        <Loader message="Cargando productos..." />
                    ) : (
                        <>
                            <GridProductos
                                productos={productos}
                                loading={loading}
                                error={error}
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={handlePageChange}
                            />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductSearch;
