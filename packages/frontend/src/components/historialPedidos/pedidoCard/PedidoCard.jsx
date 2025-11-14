import React from "react";
import { ChevronRight, Truck, XCircle, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import './PedidoCard.css';

const PedidoCard = ({ order }) => {
    const navigate = useNavigate();

    const getStatusClass = (estado) => {
        switch (estado?.toLowerCase()) {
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
        switch (estado?.toLowerCase()) {
            case "enviado":
            case "entregado":
                return <Truck size={18} />;
            case "cancelado":
                return <XCircle size={18} />;
            default:
                return <Clock size={18} />;
        }
    };

    const currencyMap = {
        PESOS_ARG: "ARS",
        DOLAR_USA: "USD",
        REAL: "BRL"
    };

    const cantidadProductos = order.items.length || 0;

    const formatCurrency = (amount, moneda) => {
        const validCurrency = currencyMap[moneda] || "ARS";
        const value = Number(amount);
        if (!Number.isFinite(value)) return "-";
        try {
            return value.toLocaleString("es-AR", {
                style: "currency",
                currency: validCurrency,
            });
        } catch {
            return value.toLocaleString("es-AR", {
                style: "currency",
                currency: "ARS",
            });
        }
    };

    return (
        <div className="order-card" role="listitem" aria-labelledby={`order-${order.id}-title`}>
            <div className="order-content">
                <div className="order-left">
                    <h2 id={`order-${order.idRelativo}-title`}>Pedido #{order.idRelativo}</h2>
                    <div className="order-info">
                        <span>{order.fechaCreacion}</span>
                        <span className="dot" aria-hidden="true">•</span>
                        <span>{cantidadProductos} productos</span>
                        <span className="dot" aria-hidden="true">•</span>
                        <span>
                    {order.direccionEntrega.calle}, {order.direccionEntrega.ciudad}
                </span>
                    </div>
                    <div className="order-total">
                        Total: {formatCurrency(order.total, order.moneda)}
                    </div>
                </div>

                <div className="order-right">
            <span
                className={`status-badge ${getStatusClass(order.estado)}`}
                role="status"
                aria-label={`Estado del pedido: ${order.estado}`}
            >
                {getStatusIcon(order.estado)} {order.estado?.toUpperCase()}
            </span>
                    <button
                        className="arrow-btn"
                        onClick={() => navigate(`/pedidos/${order.id}`)}
                        aria-label={`Ver detalles del pedido ${order.id}`}
                    >
                        <ChevronRight size={22} aria-hidden="true" />
                    </button>
                </div>
            </div>
        </div>

    );
};

export default PedidoCard;
