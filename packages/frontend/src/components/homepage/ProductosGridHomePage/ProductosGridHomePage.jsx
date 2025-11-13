import React, { useState } from "react";
import ProductCard from "../../commons/productCard/ProductCard.jsx";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./ProductosGridHomePage.css";

const ProductosGridHomePage = ({ productos }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const productosPorVista = 4;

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

    const nextSlide = () => {
        if (currentIndex + productosPorVista < productos.length) {
            setCurrentIndex(currentIndex + productosPorVista);
        }
    };

    const prevSlide = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - productosPorVista);
        }
    };

    const visibleProductos = productos.slice(currentIndex, currentIndex + productosPorVista);

    return (
        <section className="productos-section" aria-labelledby="productos-heading">
            <h2 id="productos-heading">Los Más Vendidos</h2>

            <div className="carousel-homepage-container">
                <button
                    className="carousel-homepage-btn left"
                    onClick={prevSlide}
                    disabled={currentIndex === 0}
                >
                    <FaChevronLeft />
                </button>

                <div className="carousel-homepage-track" role="list">
                    {visibleProductos.map((producto) => (
                        <ProductCard key={producto.id} producto={producto} />
                    ))}
                </div>

                <button
                    className="carousel-homepage-btn right"
                    onClick={nextSlide}
                    disabled={currentIndex + productosPorVista >= productos.length}
                >
                    <FaChevronRight />
                </button>
            </div>
        </section>
    );
};

export default ProductosGridHomePage;
