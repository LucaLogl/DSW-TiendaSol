import React from "react";
import "./ItemPedido.css";
import { Link } from "react-router-dom";


const ItemPedido = ({ item, moneda }) => {
    const { producto, cantidad, precioUnitario } = item;
    const total = cantidad * precioUnitario;
    const imagen = producto.imagenes[0] || null;

    return (
        <Link to={`/productos/${producto.id}`} className="item-pedido-link">
            <div className="item-pedido">
                <div className="item-imagen">
                    <img src={imagen} alt={producto.nombre} />
                </div>
                <div className="item-info">
                    <h4>{producto.nombre}</h4>
                    <p className="item-cantidad">Cantidad: {cantidad}</p>
                </div>
                <div className="item-precio">
                    ${total}
                </div>
            </div>
        </Link>
    );
};

export default ItemPedido;