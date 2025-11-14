import './ProductSearchBar.css';
import { SearchButton } from "../../commons/searchButton/SearchButton.jsx";
import {FaCross} from "react-icons/fa";

const ProductSearchBar = ({   filters,
                               setFilter,
                               loading,
                               totalProductos,
                               error,
                               fetchProductos,
                           })  => {
    return (
        <div className="product-search-bar">
            {/* Header */}
            <div className="search-header">
                <h2>Buscar Productos</h2>
                {!loading && totalProductos > 0 && (
                    <span className="results-count">
                        {totalProductos} productos encontrados
                    </span>
                )}
            </div>

            <div className="search-controls">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Buscar por nombre, categoría..."
                    value={filters.search ?? ''}
                    onChange={(e) => setFilter('search', e.target.value)}
                    disabled={loading}
                />

                <div className="price-filters">
                    <input
                        type="number"
                        className="price-input"
                        placeholder="Precio mín"
                        value={filters.minPrice ?? ''}
                        onChange={(e) => setFilter('minPrice', e.target.value)}
                        min="0"
                        step="0.01"
                        disabled={loading}
                    />
                    <input
                        type="number"
                        className="price-input"
                        placeholder="Precio máx"
                        value={filters.maxPrice}
                        onChange={(e) => setFilter('maxPrice', e.target.value)}
                        min="0"
                        step="0.01"
                        disabled={loading}
                    />
                </div>

                <div className="sort-control">
                    <label>Ordenar por:</label>
                    <select
                        value={filters.sort}
                        onChange={(e) => setFilter('sort', e.target.value)}
                        className="sort-select"
                        disabled={loading}
                    >
                        <option value="precio_asc">Precio menor</option>
                        <option value="precio_desc">Precio mayor</option>
                        <option value="mas_vendido">Más vendido</option>
                    </select>
                </div>

                <div className="currency-control">
                    <label>Moneda:</label>
                    <select
                        value={filters.moneda}
                        onChange={(e) => setFilter('moneda', e.target.value)}
                        className="currency-select"
                        disabled={loading}
                    >
                        <option value="PESOS_ARG">ARS (Peso Argentino)</option>
                        <option value="DOLAR_USA">USD (Dólar Estadounidense)</option>
                        <option value="REAL">Real (Brasil)</option>
                    </select>
                </div>

                {/* Botón de búsqueda personalizado */}
                <SearchButton onSearch={fetchProductos} disabled={loading} />
            </div>


            {/* Error */}
            {error && !loading && (
                <div className="error-state">
                    <FaCross size={16}  />
                    {error}
                    <button onClick={fetchProductos} className="retry-btn">
                        Intentar de nuevo
                    </button>
                </div>
            )}
        </div>
    );
};

export default ProductSearchBar;
