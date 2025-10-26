import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Package } from "lucide-react";
import pedidosMock from "../../mockData/Pedidos";

import FiltroHistorialPedidos from "../../components/filtroHistorialPedidos/FiltroHistorialPedidos";
import ListaHistorialPedidos from "../../components/listaHistorialPedidos/ListaHistorialPedidos";

import "./HistorialPedidos.css";

const HistorialPedidos = () => {
    const { id } = useParams(); // <-- extrae el id del usuario de la URL
    const [expandedOrder, setExpandedOrder] = useState(null);
    const [filter, setFilter] = useState("TODOS");

    const toggleExpand = (id) => {
        setExpandedOrder(expandedOrder === id ? null : id);
    };

    // Filtra solo los pedidos del usuario correspondiente
    const userOrders = pedidosMock.filter((p) => p.comprador.id === id);

    const filteredOrders =
        filter === "TODOS"
            ? userOrders
            : userOrders.filter(
                (p) => p.estado.toUpperCase() === filter.toUpperCase()
            );

    return (
        <div className="page-container">
            <div className="order-history">
                <div className="header">
                    <Package className="header-icon" size={36} />
                    <h1>Historial de Pedidos</h1>
                </div>

                <FiltroHistorialPedidos filter={filter} setFilter={setFilter} />

                <ListaHistorialPedidos
                    orders={filteredOrders}
                    expandedOrder={expandedOrder}
                    toggleExpand={toggleExpand}
                />
            </div>
        </div>
    );
};

export default HistorialPedidos;
