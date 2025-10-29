import React from "react";

import './FiltroHistorialPedidos.css';

const FiltroHistorialPedidos = ({ filter, setFilter }) => {
    const filtros = ["TODOS", "ENVIADO", "ENTREGADO", "CONFIRMADO", "EN PREPARACIÓN", "CANCELADO"];

    return (
        <div
            className="filter-buttons"
            role="group"
            aria-label="Filtros de pedidos por estado"
        >
            {filtros.map((f) => (
                <button
                    key={f}
                    className={`filter-btn ${filter === f ? "active" : ""}`}
                    onClick={() => setFilter(f)}
                    aria-pressed={filter === f}
                >
                    {f}
                </button>
            ))}
        </div>

    );
};

export default FiltroHistorialPedidos;
