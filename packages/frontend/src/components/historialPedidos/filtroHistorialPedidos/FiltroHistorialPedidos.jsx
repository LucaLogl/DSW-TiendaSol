import React from "react";
import './FiltroHistorialPedidos.css';

const FiltroHistorialPedidos = ({ filter, setFilter, isLoading }) => {
    const estadoMap = {
        "TODOS": null,
        "PENDIENTE": "PENDIENTE",
        "ENVIADO": "ENVIADO",
        "ENTREGADO": "ENTREGADO",
        "CONFIRMADO": "CONFIRMADO",
        "EN PREPARACIÓN": "EN_PREPARACION",
        "CANCELADO": "CANCELADO"
    };

    const estados = Object.keys(estadoMap);

    return (
        <div
            className="filter-buttons"
            role="group"
            aria-label="Filtros de pedidos por estado"
        >
            {estados.map((label) => (
                <button
                    key={label}
                    className={`filter-btn ${filter === estadoMap[label] ? "active" : ""} ${isLoading ? "loading" : ""}`}
                    onClick={() => setFilter(estadoMap[label])}
                    aria-pressed={filter === estadoMap[label]}
                    disabled={isLoading}
                >
                    {label}
                    {filter === estadoMap[label] && <span className="filter-indicator"></span>}
                </button>
            ))}
        </div>
    );
};

export default FiltroHistorialPedidos;