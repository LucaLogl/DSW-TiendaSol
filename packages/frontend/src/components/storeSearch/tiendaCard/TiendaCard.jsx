import React from "react";
import "./TiendaCard.css";

const TiendaCard = ({ vendedor, isLoading, onVisitar }) => {
    const getInitials = (nombre) =>
        nombre
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

    console.log(vendedor);
    const ubicacion = vendedor.direccion?.ubicacion
        ? `${vendedor.direccion.ubicacion.ciudad}, ${vendedor.direccion.ubicacion.provincia}`
        : "Ubicación no disponible";

    const hasImage = !!vendedor.imagenPerfil;

    return (
        <article role="listitem" className="tienda-card">
            <div className="tienda-logo-container">
                {hasImage ? (
                    <img
                        src={vendedor.imagenPerfil}
                        alt={`Logo de ${vendedor.nombre}`}
                        className="tienda-logo tienda-logo-img"
                        loading="lazy"
                    />
                ) : (
                    <div
                        className="tienda-logo tienda-logo-fallback"
                        aria-label={`Logo de ${vendedor.nombre}`}
                    >
                        {getInitials(vendedor.nombre)}
                    </div>
                )}
                <div className="tienda-status-badge" aria-hidden="true"></div>
            </div>

            <h3>{vendedor.nombre}</h3>

            <div className="tienda-rating">
                <span aria-label={`Productos vendidos: ${vendedor.productosVendidos}`}>
                    🛒 {vendedor.productosVendidos.toLocaleString()} ventas
                </span>
            </div>

            <div className="tienda-info">
                {vendedor.productosActivos} productos · {ubicacion}
            </div>

            <button
                onClick={() => onVisitar(vendedor)}
                disabled={isLoading}
                aria-label={`Visitar la tienda ${vendedor.nombre}`}
                className={`tienda-button ${isLoading ? "loading" : ""}`}
            >
                {isLoading ? "Cargando..." : "Visitar tienda →"}
            </button>
        </article>
    );
};

export default TiendaCard;
