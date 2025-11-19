import React from "react";
import { ChevronRight, Truck, XCircle, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {useState, useEffect} from "react";
import './PedidoCard.css';
import {getUser} from "../../../services/UsersService.js";

const PedidoCard = ({ order, index = 0, esVendedor}) => {
    const navigate = useNavigate();
    const [comprador, setComprador] = useState(null);

    useEffect( () => {
        if(order && order.comprador){
            getUser(order.comprador)
                .then(data => setComprador(data))
                .catch(error => console.error("Error al obtener el comprador:", error));
        }
    }, [order]

    )

    const getStatusConfig = (estado) => {
        const configs = {
            enviado: {
                class: "status-enviado",
                icon: Truck,
                label: "ENVIADO"
            },

            entregado: {
                class: "status-enviado",
                icon: Truck,
                label: "ENTREGADO"
            },

            cancelado: {
                class: "status-cancelado",
                icon: XCircle,
                label: "CANCELADO"
            },

            pendiente: {
                class: "status-pendiente",
                icon: Clock,
                label: "PENDIENTE"
            },

            confirmado: {
                class: "status-confirmado",
                icon: Clock,
                label: "CONFIRMADO"
            },

            "en preparación": {
                class: "status-en-preparacion",
                icon: Clock,
                label: "EN PREPARACIÓN"
            },

            en_preparacion: {
                class: "status-en-preparacion",
                icon: Clock,
                label: "EN PREPARACIÓN"
            }
        };

        return configs[estado?.toLowerCase()] || { class: "", icon: Clock, label: estado?.toUpperCase() };
    };

    const statusConfig = getStatusConfig(order.estado);
    const StatusIcon = statusConfig.icon;

    const currencyMap = {
        PESOS_ARG: "ARS",
        DOLAR_USA: "USD",
        REAL: "BRL"
    };

    const cantidadProductos = order.items?.length || 0;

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
        <div
            className="order-card"
            role="listitem"
            aria-labelledby={`order-${order.idRelativo}-title`}
            style={{ animationDelay: `${index * 0.05}s` }}
        >
            <div className="order-content">
                <div className="order-left">
                    <h2 id={`order-${order.idRelativo}-title`}>
                        Pedido #{order.idRelativo}
                        {esVendedor && comprador?.nombre && ` de ${comprador.nombre}`}
                    </h2>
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
                        {formatCurrency(order.total, order.moneda)}
                    </div>
                </div>

                <div className="order-right">
                    <span
                        className={`status-badge ${statusConfig.class}`}
                        role="status"
                        aria-label={`Estado del pedido: ${statusConfig.label}`}
                    >
                        <StatusIcon size={16} />
                        {statusConfig.label}
                    </span>
                    <button
                        className="arrow-btn"
                        onClick={() => navigate(`/pedidos/${order.id}`)}
                        aria-label={`Ver detalles del pedido ${order.idRelativo}`}
                    >
                        <ChevronRight size={20} aria-hidden="true" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PedidoCard;