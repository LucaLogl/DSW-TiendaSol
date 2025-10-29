import React from "react";
import { ChevronRight, Truck, XCircle, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import './PedidoCard.css';

const PedidoCard = ({ order }) => {
    const navigate = useNavigate();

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
        <div className="order-card">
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
                        onClick={() => navigate(`/pedidos/${order.id}`)}
                    >
                        <ChevronRight size={22} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PedidoCard;
