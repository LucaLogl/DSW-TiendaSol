import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './ProductosGridHomePage.css';

const ProductosGridHomePage = ({ productos }) => {
    const [hoveredId, setHoveredId] = useState(null);
    const navigate = useNavigate();

    const handleProductClick = (producto) => {
        navigate(`/productos/${producto.id}`);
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
        <section className="productos-section" aria-labelledby="productos-heading">
            <h2 id="productos-heading">Los Más Vendidos</h2>
            <div className="productos-grid" role="list">
                {productos.map((producto) => (
                    <article
                        key={producto.id}
                        role="listitem"
                        className={`producto-card ${hoveredId === producto.id ? 'hovered' : ''}`}
                        onMouseEnter={() => setHoveredId(producto.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => handleProductClick(producto)}
                        tabIndex={0} // 👈 permite navegar con teclado
                        aria-label={`Ver detalles de ${producto.nombre}`}
                    >
                        <div className="producto-image-container">
                            <span className="producto-badge" aria-hidden="true">#{producto.id}</span>
                            <img
                                src={producto.imagenes[0]}
                                alt={`Imagen del producto ${producto.nombre}`}
                            />
                        </div>
                        <div className="producto-info">
                            <h3>{producto.nombre}</h3>
                            <p className="producto-titulo">{producto.titulo}</p>
                            <span className="producto-precio">
                        ${producto.precio.toLocaleString('es-AR')}
                    </span>
                        </div>
                    </article>
                ))}
            </div>
        </section>

    );
};

export default ProductosGridHomePage;
