import React from "react";
import PedidoCard from "./../pedidoCard/PedidoCard";

import './ListaHistorialPedidos.css';

const ListaHistorialPedidos = ({ orders, expandedOrder, toggleExpand }) => {
    if (orders.length === 0) {
        return <p className="no-orders">No hay pedidos con ese estado.</p>;
    }

    return (
        <div className="orders-container">
            {orders.map((order) => (
                <PedidoCard
                    key={order.id}
                    order={order}
                    expandedOrder={expandedOrder}
                    toggleExpand={toggleExpand}
                />
            ))}
        </div>
    );
};

export default ListaHistorialPedidos;
