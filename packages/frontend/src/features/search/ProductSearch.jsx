import { useState, useEffect } from 'react';
import './Search.css';
import GridProductos from "../../components/productSearch/GridProducto/GridProductos";
import {useParams} from "react-router-dom";
import {fetchProductosDeVendedor} from "../../services/ProductService.js";
import {getUser} from "../../services/UsersService.js";
import Loader from "../../components/commons/Loader/Loader.jsx";
import HeaderStore from "../../components/productSearch/headerStore/HeaderStore.jsx";
import Pagination from "../../components/commons/pagination/Pagination.jsx";
import {FaSearch} from "react-icons/fa";

const ProductSearch = () => {
    const { idVendedor } = useParams();
    const [productos, setProductos] = useState([]);
    const [totalProductos, setTotalProductos] = useState(0);
    const [tienda, setTienda] = useState(null);
    const [loadingTienda, setLoadingTienda] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [searchText, setSearchText] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4;
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = productos.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(productos.length / itemsPerPage);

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
    }, [idVendedor]);

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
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
                <aside className="filters-sidebar">
                    <div className="filters-header">
                        <h3>Filtros</h3>
                        <button className="clear-filters">✕</button>
                    </div>

                    <div className="filter-section">
                        <h4>Rango de Precio</h4>
                        <div className="price-slider-container">
                            <div className="dual-range-slider">
                                <input
                                    type="range"
                                    min="0"
                                    max="1000000"
                                    step="1000"
                                    value={filters.minPrice}
                                    onChange={(e) => {
                                        const newMin = Number(e.target.value);
                                        if (newMin <= filters.maxPrice) {
                                            setFilter('minPrice', newMin, false);
                                        }
                                    }}
                                    className="price-slider price-slider-min"
                                />
                                <input
                                    type="range"
                                    min="0"
                                    max="1000000"
                                    step="1000"
                                    value={filters.maxPrice}
                                    onChange={(e) => {
                                        const newMax = Number(e.target.value);
                                        if (newMax >= filters.minPrice) {
                                            setFilter('maxPrice', newMax, false);
                                        }
                                    }}
                                    className="price-slider price-slider-max"
                                />
                            </div>

                            <div className="price-labels">
                                <span>${Number(filters.minPrice).toLocaleString()}</span>
                                <span>${Number(filters.maxPrice).toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="filter-section">
                        <h4>Moneda</h4>
                        <select
                            value={filters.moneda}
                            onChange={(e) => setFilter('moneda', e.target.value)}
                        >
                            <option value="">Todas</option>
                            <option value="ARS">ARS</option>
                            <option value="USD">USD</option>
                            <option value="REA">REA</option>
                        </select>
                    </div>

                    <div className="filter-section">
                        <h4>Ordenar por</h4>
                        <select
                            value={filters.sort}
                            onChange={(e) => setFilter('sort', e.target.value)}
                        >
                            <option value="precio_asc">Precio: Menor a Mayor</option>
                            <option value="precio_desc">Precio: Mayor a Menor</option>
                            <option value="ventas_desc">Más Vendidos</option>
                        </select>
                    </div>

                    <button className="apply-filters" onClick={fetchProductos}>
                        Aplicar Filtros
                    </button>
                </aside>

                <div className="search-main-content">
                    {loading ? (
                        <Loader message="Cargando productos..." />
                    ) : (
                        <>
                            <GridProductos
                                productos={currentItems}
                                loading={loading}
                                error={error}
                            />

                            {totalPages > 0 && (
                                <div className="paginacion">
                                    <Pagination
                                        currentPage={currentPage}
                                        totalPages={totalPages}
                                        onPageChange={handlePageChange}
                                    />
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductSearch;

