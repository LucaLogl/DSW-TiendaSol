import React from "react";
import "./ItemPedido.css";

const ItemPedido = ({ item, moneda }) => {
    const { producto, cantidad, precioUnitario } = item;
    const total = cantidad * precioUnitario;

    return (
        <div className="item-pedido">
            <div className="item-imagen">
                {producto.imagen ? (
                    <img src={producto.imagen} alt={producto.nombre} />
                ) : (
                    <div className="item-placeholder">
                        {producto.nombre.includes("Laptop") && "💻"}
                        {producto.nombre.includes("Mouse") && "🖱️"}
                        {!producto.nombre.includes("Laptop") && !producto.nombre.includes("Mouse") && "📦"}
                    </div>
                )}
            </div>
            <div className="item-info">
                <h4>{producto.nombre}</h4>
                <p className="item-cantidad">Cantidad: {cantidad}</p>
            </div>
            <div className="item-precio">
                ${total}
            </div>
        </div>
    );
};

export default ItemPedido;