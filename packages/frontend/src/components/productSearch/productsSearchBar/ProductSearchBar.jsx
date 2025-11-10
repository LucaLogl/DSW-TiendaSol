import { Package } from 'lucide-react';
import './ProductSearchBar.css';
import { SearchButton } from "../../commons/searchButton/SearchButton.jsx";
import {FaCross} from "react-icons/fa";

const ProductSearchBar = ({
                              searchTerm,
                              setSearchTerm,
                              minPrice,
                              setMinPrice,
                              maxPrice,
                              setMaxPrice,
                              sortBy,
                              setSortBy,
                              moneda,
                              setMoneda,
                              loading,
                              totalProductos,
                              error,
                              fetchProductos,
                          }) => {
    return (
        <div className="product-search-bar">
            {/* Header */}
            <div className="search-header">
                <Package className="search-icon" size={24} />
                <h2>Buscar Productos</h2>
                {!loading && totalProductos > 0 && (
                    <span className="results-count">
                        {totalProductos} productos encontrados
                    </span>
                )}
            </div>

            {/* Controles de búsqueda */}
            <div className="search-controls">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Buscar por nombre, categoría..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    disabled={loading}
                />

                <div className="price-filters">
                    <input
                        type="number"
                        className="price-input"
                        placeholder="Precio mín"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        min="0"
                        step="0.01"
                        disabled={loading}
                    />
                    <input
                        type="number"
                        className="price-input"
                        placeholder="Precio máx"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        min="0"
                        step="0.01"
                        disabled={loading}
                    />
                </div>

                <div className="sort-control">
                    <label>Ordenar por:</label>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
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
                        value={moneda}
                        onChange={(e) => setMoneda(e.target.value)}
                        className="currency-select"
                        disabled={loading}
                    >
                        <option value="PESOS_ARG">ARS (Peso Argentino)</option>
                        <option value="DOLAR_USA">USD (Dólar Estadounidense)</option>
                        <option value="REAL">Real (Brasil)</option>
                    </select>
                </div>

                {/* Botón de búsqueda personalizado */}
                <SearchButton onClick={fetchProductos} disabled={loading} />
            </div>

            {/* Loader */}
            {loading && (
                <div className="loading-state">
                    <div className="spinner" />
                    <p>Cargando productos...</p>
                </div>
            )}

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
