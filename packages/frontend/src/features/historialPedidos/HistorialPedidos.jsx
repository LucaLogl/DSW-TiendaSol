import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Package } from "lucide-react";
import pedidosMock from "../../mockData/Pedidos";

import FiltroHistorialPedidos from "../../components/filtroHistorialPedidos/FiltroHistorialPedidos";
import ListaHistorialPedidos from "../../components/listaHistorialPedidos/ListaHistorialPedidos";

import "./HistorialPedidos.css";

const HistorialPedidos = () => {
    const { id } = useParams();
    const [filter, setFilter] = useState("TODOS");

    // Filtra solo los pedidos del usuario correspondiente

    const userOrders = pedidosMock.filter(
        (p) =>
            String(p.comprador.id) === String(id) ||
            String(p.vendedor.id) === String(id)
    );

    const filteredOrders =
        filter === "TODOS"
            ? userOrders
            : userOrders.filter(
                (p) => p.estado.toUpperCase() === filter.toUpperCase()
            );

    return (
        <div className="page-container" role="main">
            <div className="order-history">
                <div className="header">
                    <Package className="header-icon" size={36} aria-hidden="true" />
                    <h1 id="order-history-title">Historial de Pedidos</h1>
                </div>

                <FiltroHistorialPedidos
                    filter={filter}
                    setFilter={setFilter}
                    aria-labelledby="order-history-title"
                />

                <ListaHistorialPedidos
                    orders={filteredOrders}
                    aria-labelledby="order-history-title"
                />
            </div>
        </div>

    );
};

export default HistorialPedidos;
