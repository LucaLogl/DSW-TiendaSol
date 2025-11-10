import React from "react";
import PedidoCard from "../pedidoCard/PedidoCard.jsx";
import './ListaHistorialPedidos.css';

const ListaHistorialPedidos = ({ orders }) => {
    if (orders.length === 0) {
        return <p className="no-orders">No hay pedidos con ese estado.</p>;
    }

    return (
        <div
            className="orders-container"
            role="list"
            aria-label="Lista de pedidos filtrados"
        >
            {orders.map((order) => (
                <PedidoCard key={order.id} order={order} role="listitem" />
            ))}
        </div>

    );
};

export default ListaHistorialPedidos;
