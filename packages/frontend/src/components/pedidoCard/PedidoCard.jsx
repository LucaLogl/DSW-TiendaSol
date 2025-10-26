import React from "react";
import { ChevronRight, ChevronDown, Truck, XCircle, Clock } from "lucide-react";
import DetallesPedido from "../detallesPedido/DetallesPedido";

import './PedidoCard.css';

const PedidoCard = ({ order, expandedOrder, toggleExpand }) => {
    const getStatusClass = (estado) => {
        switch (estado.toLowerCase()) {
            case "enviado":
            case "entregado":
                return "status-enviado";
            case "cancelado":
                return "status-cancelado";
            case "confirmado":
            case "en preparación":
                return "status-pendiente";
            default:
                return "";
        }
    };

    const getStatusIcon = (estado) => {
        switch (estado.toLowerCase()) {
            case "enviado":
            case "entregado":
                return <Truck size={18} />;
            case "cancelado":
                return <XCircle size={18} />;
            default:
                return <Clock size={18} />;
        }
    };

    const formatCurrency = (amount, currency) =>
        amount.toLocaleString("es-AR", {
            style: "currency",
            currency: currency || "ARS",
        });

    return (
        <div
            className={`order-card ${expandedOrder === order.id ? "expanded" : ""}`}
            onClick={() => toggleExpand(order.id)}
        >
            <div className="order-content">
                <div className="order-left">
                    <h2>Pedido #{order.id}</h2>
                    <div className="order-info">
                        <span>{order.fechaCreacion}</span>
                        <span className="dot">•</span>
                        <span>{order.cantidadProductos} productos</span>
                        <span className="dot">•</span>
                        <span>
                            {order.direccionEntrega.calle}, {order.direccionEntrega.ciudad}
                        </span>
                    </div>
                    <div className="order-total">
                        Total: {formatCurrency(order.total, order.moneda)}
                    </div>
                </div>

                <div className="order-right">
                    <span className={`status-badge ${getStatusClass(order.estado)}`}>
                        {getStatusIcon(order.estado)} {order.estado.toUpperCase()}
                    </span>
                    <button
                        className="arrow-btn"
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleExpand(order.id);
                        }}
                    >
                        {expandedOrder === order.id ? (
                            <ChevronDown size={22} />
                        ) : (
                            <ChevronRight size={22} />
                        )}
                    </button>
                </div>
            </div>

            {expandedOrder === order.id && <DetallesPedido order={order} />}
        </div>
    );
};

export default PedidoCard;
