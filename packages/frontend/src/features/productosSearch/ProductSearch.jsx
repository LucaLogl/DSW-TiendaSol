import { useState, useEffect, useRef } from 'react';
import './ProductSearch.css';
import GridProductos from "../../components/productSearch/GridProducto/GridProductos";
import {useParams} from "react-router-dom";
import {fetchProductosDeVendedor} from "../../services/ProductService.js";
import {getUser} from "../../services/UsersService.js";
import Loader from "../../components/commons/Loader/Loader.jsx";
import HeaderStore from "../../components/productSearch/headerStore/HeaderStore.jsx";
import Pagination from "../../components/commons/pagination/Pagination.jsx";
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
    const [filters, setFilters] = useState({
        search: '',
        minPrice: 0,
        maxPrice: 1000000,
        moneda: '',
        sort: 'precio_asc',
        page: 0,
        limit: 4
    });

    const currentPage = filters.page + 1;

    const setFilter = (key, value, resetPage = true) => {
        setFilters(prev => ({
            ...prev,
            [key]: value,
            ...(resetPage && key !== 'page' ? { page: 0 } : {})
        }));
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
            const headerOffset = 10; // Ajusta según la altura de tu header
            const elementPosition = searchLayout.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }, [filters.page]);


    // Fetch cuando cambien los filtros.page (o idVendedor)
    useEffect(() => {
        if (!idVendedor) return;
        fetchProductos();
    }, [idVendedor, filters.page, filters.search, filters.minPrice, filters.maxPrice, filters.sort, filters.limit]);

    // SCROLL: cuando cambie la página, scrollear el contenedor de productos al top
    useEffect(() => {
        if (mainContentRef.current) {
            mainContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [filters.page]);// se ejecuta justo después de que filters.page cambie y el fetch se dispare

    const handlePageChange = (page) => {
        // Validar límites
        if (page < 1) page = 1;
        if (page > (totalPages || 1)) page = totalPages || 1;

        // Convertir de 1-indexed (UI) a 0-indexed (backend)
        setFilter('page', page - 1, false);
    };

    const handleApplyFilters = (newFilters) => {
        setFilters(prev => ({
            ...prev,
            ...newFilters,
            page: 0 // Reinicia la página
        }));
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
