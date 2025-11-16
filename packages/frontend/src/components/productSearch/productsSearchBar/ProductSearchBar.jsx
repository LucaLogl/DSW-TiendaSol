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
