import { useState } from 'react';
import Slider from '@mui/material/Slider';
import './FiltrosProducto.css';

const FiltrosProducto = ({ filters, onApplyFilters }) => {
    // Estado local temporal
    const [localFilters, setLocalFilters] = useState({
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
        moneda: filters.moneda,
        sort: filters.sort,
    });

    const handlePriceChange = (event, newValue) => {
        setLocalFilters(prev => ({
            ...prev,
            minPrice: newValue[0],
            maxPrice: newValue[1]
        }));
    };

    const handleSelectChange = (key, value) => {
        setLocalFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleClearFilters = () => {
        const cleared = { minPrice: 0, maxPrice: 1000000, moneda: '', sort: 'precio_asc' };
        setLocalFilters(cleared);
    };

    const handleApplyFilters = () => {
        onApplyFilters(localFilters); // Solo aquí se actualizan los filtros globales
    };

    return (
        <aside className="filters-sidebar">
            <div className="filters-header">
                <h3>Filtros</h3>
                <button className="clear-filters" onClick={handleClearFilters}>✕</button>
            </div>

            <div className="filter-section">
                <h4>Rango de Precio</h4>
                <Slider
                    value={[localFilters.minPrice, localFilters.maxPrice]}
                    onChange={handlePriceChange}
                    min={0}
                    max={1000000}
                    step={1000}
                    sx={{
                        color: "var(--primary-blue)",
                        height: 6,
                        "& .MuiSlider-thumb": {
                            backgroundColor: "var(--primary-blue)",
                            width: 18,
                            height: 18,
                        },
                        "& .MuiSlider-rail": {
                            backgroundColor:"var(--primary-gray-light)",
                            opacity: 1
                        }
                    }}
                />
                <div className="price-labels">
                    <span>${Number(localFilters.minPrice).toLocaleString()}</span>
                    <span>${Number(localFilters.maxPrice).toLocaleString()}</span>
                </div>
            </div>

            <div className="filter-section">
                <h4>Moneda</h4>
                <select
                    value={localFilters.moneda}
                    onChange={(e) => handleSelectChange('moneda', e.target.value)}
                >
                    <option value="">Todas</option>
                    <option value="PESOS_ARG">ARS</option>
                    <option value="DOLAR_USA">USD</option>
                    <option value="REAL">REA</option>
                </select>
            </div>

            <div className="filter-section">
                <h4>Ordenar por</h4>
                <select
                    value={localFilters.sort}
                    onChange={(e) => handleSelectChange('sort', e.target.value)}
                >
                    <option value="precio_asc">Precio: Menor a Mayor</option>
                    <option value="precio_desc">Precio: Mayor a Menor</option>
                    <option value="ventas_desc">Más Vendidos</option>
                </select>
            </div>

            <button className="apply-filters" onClick={handleApplyFilters}>
                Aplicar Filtros
            </button>
        </aside>
    );
};

export default FiltrosProducto;
