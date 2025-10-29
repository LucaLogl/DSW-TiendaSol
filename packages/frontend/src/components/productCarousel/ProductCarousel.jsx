import React, { useState } from 'react';
import { FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import "./ProductCarousel.css"

const ProductCarousel = ({ producto }) => {
    const [imagenActual, setImagenActual] = useState(0);

    const siguienteImagen = () => {
        setImagenActual((prev) =>
            prev === producto.imagenes.length - 1 ? 0 : prev + 1
        );
    };

    const imagenAnterior = () => {
        setImagenActual((prev) =>
            prev === 0 ? producto.imagenes.length - 1 : prev - 1
        );
    };

    const seleccionarImagen = (index) => {
        setImagenActual(index);
    };


    return (
        <div className="carousel-container">
            {/* Imagen Principal */}
            <div className="carousel-main">
                <button
                    className="carousel-button carousel-button-left"
                    onClick={imagenAnterior}
                    aria-label="Imagen anterior"
                >
                    <FaArrowLeft size={32} color={"#000"}/>
                </button>

                <div className="carousel-image-wrapper">
                    <img
                        src={producto?.imagenes[imagenActual]}
                        alt={`${producto?.nombre} - Vista ${imagenActual + 1}`}
                        className="carousel-image"
                    />
                    <div className="carousel-label">Imagen Principal</div>
                </div>

                <button
                    className="carousel-button carousel-button-right"
                    onClick={siguienteImagen}
                    aria-label="Imagen siguiente"
                >
                    <FaArrowRight size={32} color={"#000"} />
                </button>
            </div>

            {/* Miniaturas */}
            <div className="carousel-thumbnails">
                {producto.imagenes.map((imagen, index) => (
                    <button
                        key={index}
                        className={`carousel-thumbnail ${imagenActual === index ? 'active' : ''}`}
                        onClick={() => seleccionarImagen(index)}
                        aria-label={`Ver vista ${index + 1}`}
                    >
                        <img
                            src={imagen}
                            alt={`Vista ${index + 1}`}
                        />
                        <span className="thumbnail-label">Vista {index + 1}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};


export default ProductCarousel;