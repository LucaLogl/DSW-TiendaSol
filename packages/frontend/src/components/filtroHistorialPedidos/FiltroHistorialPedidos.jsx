import React from "react";

import './FiltroHistorialPedidos.css';

const FiltroHistorialPedidos = ({ filter, setFilter }) => {
    const filtros = ["TODOS", "ENVIADO", "ENTREGADO", "CONFIRMADO", "EN PREPARACIÓN", "CANCELADO"];

    return (
        <div className="filter-buttons">
            {filtros.map((f) => (
                <button
                    key={f}
                    className={`filter-btn ${filter === f ? "active" : ""}`}
                    onClick={() => setFilter(f)}
                >
                    {f}
                </button>
            ))}
        </div>
    );
};

export default FiltroHistorialPedidos;
