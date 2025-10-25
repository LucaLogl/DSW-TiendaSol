import React, { useState } from "react";
import './ProductosGridHomePage.css';

const ProductosGridHomePage = ({ productos }) => {
    const [hoveredId, setHoveredId] = useState(null);

    const handleProductClick = (producto) => {
        alert(`Ver detalles de: ${producto.nombre}`);
    };

    if (!productos || productos.length === 0) {
        return (
            <div className="productos-section">
                <h2>Los Más Vendidos</h2>
                <div className="productos-grid">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="producto-card skeleton"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="productos-section">
            <h2>Los Más Vendidos</h2>
            <div className="productos-grid">
                {productos.map((producto) => (
                    <div
                        key={producto.id}
                        className={`producto-card ${hoveredId === producto.id ? 'hovered' : ''}`}
                        onMouseEnter={() => setHoveredId(producto.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => handleProductClick(producto)}
                    >
                        <div className="producto-image-container">
                            <span className="producto-badge">#{producto.id}</span>
                            <img src={producto.imagenes[0]} alt={producto.nombre} />
                        </div>
                        <div className="producto-info">
                            <h3>{producto.nombre}</h3>
                            <p className="producto-titulo">{producto.titulo}</p>
                            <span className="producto-precio">
                                ${producto.precio.toLocaleString('es-AR')}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductosGridHomePage;
