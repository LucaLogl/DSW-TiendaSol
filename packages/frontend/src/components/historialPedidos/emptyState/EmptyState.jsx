import React from "react";
import { ShoppingBag } from "lucide-react";
import './EmptyState.css';

const EmptyState = ({ filter }) => {
    return (
        <div className="empty-state">
            <div className="empty-icon">
                <ShoppingBag size={64} strokeWidth={1.5} />
            </div>
            <h3>No hay pedidos {filter ? `con estado "${filter}"` : "disponibles"}</h3>
            <p>
                {filter
                    ? "Intenta cambiar el filtro para ver otros pedidos"
                    : "Aún no has realizado ningún pedido"}
            </p>
        </div>
    );
};

export default EmptyState;