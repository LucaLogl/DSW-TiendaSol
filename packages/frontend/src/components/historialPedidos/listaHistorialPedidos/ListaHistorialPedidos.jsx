import React from "react";
import PedidoCard from "../pedidoCard/PedidoCard.jsx";
import './ListaHistorialPedidos.css';

const ListaHistorialPedidos = ({ orders, esVendedor }) => {
    return (
        <div
            className="orders-container"
            role="list"
            aria-label="Lista de pedidos filtrados"
        >
            {orders.map((order, index) => (
                <PedidoCard
                    key={order.id}
                    order={order}
                    index={index}
                    role="listitem"
                    esVendedor={esVendedor}
                />
            ))}
        </div>
    );
};

export default ListaHistorialPedidos;