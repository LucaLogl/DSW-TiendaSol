import React from 'react';
import './GridProductos.css';
import ProductCard from '../../commons/productCard/ProductCard.jsx';
import { Package, Loader2 } from 'lucide-react';
import Pagination from '../../commons/pagination/Pagination.jsx';
import {FaCross} from "react-icons/fa";
import ProductCardHorizontal from "../productCard/ProductCardHorizontal.jsx";

const GridProductos = ({
                           productos = [],
                           loading = false,
                           error = null,
                           totalPages = 1,
                           currentPage = 1,
                           onPageChange,
                           emptyMessage = "No se encontraron productos"
                       }) => {
    if (loading) {
        return (
            <div className="loading-state">
                <Loader2 className="spinner" size={48} />
                <p>Cargando productos...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="error-state">
                <FaCross color="red" size={16} />
            </div>
        );
    }

    if (productos.length === 0) {
        return (
            <div className="no-results">
                <Package size={64} />
                <p>{emptyMessage}</p>
            </div>
        );
    }

    return (
        <>
            <div className="products-grid">
                {productos.map(producto => (
                    <ProductCardHorizontal key={producto.id} producto={producto} />
                ))}
            </div>

            {totalPages > 1 && (
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={onPageChange}
                />
            )}
        </>
    );
};

export default GridProductos;
