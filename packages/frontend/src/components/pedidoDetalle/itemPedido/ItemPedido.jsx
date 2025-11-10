import React, {useEffect, useState} from "react";
import "./ItemPedido.css";
import { Link } from "react-router-dom";
import {fetchProducto} from "../../../services/ProductService.js";


const ItemPedido = ({ item, moneda }) => {
    const { productoId, cantidad, nombreProducto, precioUnitario } = item;
    const [productoData, setProductoData] = useState(null);
    const total = cantidad * precioUnitario;
    const imagen = productoData?.imagenes[0] || null;

    useEffect(() => {
        fetchProducto(productoId)
            .then((data) => {
                console.log("data" + data);
                setProductoData(data);
            })
            .catch((error) => {
                console.error("Error al obtener el producto:", error);
            })
    }, [productoId]);
    return (
        <Link to={`/productos/${productoId}`} className="item-pedido-link">
            <div className="item-pedido">
                <div className="item-imagen">
                    <img src={imagen} alt={nombreProducto} />
                </div>
                <div className="item-info">
                    <h4>{nombreProducto}</h4>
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