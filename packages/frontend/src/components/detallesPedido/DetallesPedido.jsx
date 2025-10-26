import React from "react";
import './DetallesPedido.css';

const DetallesPedido = ({ order }) => {
    return (
        <div className="order-details">
            <p><strong>Comprador:</strong> {order.comprador.nombre}</p>
            <p><strong>Vendedor:</strong> {order.vendedor.nombre}</p>
            <p><strong>Forma de pago:</strong> Tarjeta de crédito</p>
            <p><strong>Historial de estados:</strong></p>
            <ul className="order-status-history">
                {order.historialEstados.map((h, i) => (
                    <li key={i}>
                        <span className="estado">{h.estado}</span> —{" "}
                        <span className="fecha">{h.fecha}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default DetallesPedido;
