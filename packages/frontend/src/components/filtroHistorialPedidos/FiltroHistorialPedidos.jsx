import React from "react";

import './FiltroHistorialPedidos.css';

const FiltroHistorialPedidos = ({ filter, setFilter }) => {
    const filtros = ["TODOS", "PENDIENTE", "ENVIADO", "ENTREGADO", "CONFIRMADO", "EN PREPARACIÓN", "CANCELADO"];

    const estadoMap = {
        "TODOS": null,
        "PENDIENTE": "PENDIENTE",
        "ENVIADO": "ENVIADO",
        "ENTREGADO": "ENTREGADO",
        "CONFIRMADO": "CONFIRMADO",
        "EN PREPARACIÓN": "EN_PREPARACION",
        "CANCELADO": "CANCELADO"
    };

    return (
        <div
            className="filter-buttons"
            role="group"
            aria-label="Filtros de pedidos por estado"
        >
            {filtros.map((f) => (
                <button
                    key={f}
                    className={`filter-btn ${filter === estadoMap[f] ? "active" : ""}`}
                    onClick={() => setFilter(estadoMap[f])}
                    aria-pressed={filter === f}
                >
                    {f}
                </button>
            ))}
        </div>

    );
};

export default FiltroHistorialPedidos;
