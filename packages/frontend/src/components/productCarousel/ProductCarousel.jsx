import React, { useState } from 'react';
import { FaArrowRight, FaArrowLeft, FaImage } from 'react-icons/fa';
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
            {producto?.imagenes && producto.imagenes.length > 0 ? (
                <>
                    <div className="carousel-main">
                        <button
                            className="carousel-button carousel-button-left"
                            onClick={imagenAnterior}
                            aria-label="Imagen anterior"
                        >
                            <FaArrowLeft size={32} color={"#000"} />
                        </button>

                        <div className="carousel-image-wrapper">
                            <img
                                src={producto.imagenes[imagenActual] ?? ''}
                                alt={`${producto?.nombre ?? 'Producto'} - Vista ${imagenActual + 1}`}
                                className="carousel-image"
                            />
                        </div>

                        <button
                            className="carousel-button carousel-button-right"
                            onClick={siguienteImagen}
                            aria-label="Imagen siguiente"
                        >
                            <FaArrowRight size={32} color={"#000"} />
                        </button>
                    </div>

                    <div className="carousel-thumbnails">
                        {producto.imagenes.map((imagen, index) => (
                            <button
                                key={index}
                                className={`carousel-thumbnail ${imagenActual === index ? 'active' : ''}`}
                                onClick={() => seleccionarImagen(index)}
                                aria-label={`Ver vista ${index + 1}`}
                            >
                                <img src={imagen} alt={`Vista ${index + 1}`} />
                                <span className="thumbnail-label">Vista {index + 1}</span>
                            </button>
                        ))}
                    </div>
                </>
            ) : (
                <div className="carousel-no-images-wrapper">
                    <FaImage className={"no-images-icon"} size={64} color={"#ccc"} />
                    <h1 className={"no-images-info"}>No hay imágenes disponibles para este producto.</h1>
                </div>
            )}
        </div>
    );
};


export default ProductCarousel;