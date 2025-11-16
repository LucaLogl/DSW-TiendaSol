import React, {useEffect, useState} from "react";
import "./ItemPedido.css";
import { Link } from "react-router-dom";
import {fetchProducto} from "../../../services/ProductService.js";

const ItemPedido = ({ item, moneda, index }) => {
    const { productoId, cantidad, nombreProducto, precioUnitario } = item;
    const [productoData, setProductoData] = useState(null);
    const [imageLoaded, setImageLoaded] = useState(false);
    const total = cantidad * precioUnitario;
    const imagen = productoData?.imagenes[0] || null;

    useEffect(() => {
        fetchProducto(productoId)
            .then((data) => {
                setProductoData(data);
            })
            .catch((error) => {
                console.error("Error al obtener el producto:", error);
            })
    }, [productoId]);

    return (
        <Link
            to={`/productos/${productoId}`}
            className="item-pedido-link"
            style={{ '--item-index': index }}
        >
            <div className="item-pedido">
                <div className="item-imagen">
                    {imagen ? (
                        <>
                            <img
                                src={imagen}
                                alt={nombreProducto}
                                onLoad={() => setImageLoaded(true)}
                                className={imageLoaded ? 'loaded' : ''}
                            />
                            {!imageLoaded && <div className="image-skeleton"></div>}
                        </>
                    ) : (
                        <div className="item-placeholder">📦</div>
                    )}
                    <div className="cantidad-badge">{cantidad}x</div>
                </div>
                <div className="item-info">
                    <h4>{nombreProducto}</h4>
                    <div className="item-detalles">
                        <span className="precio-unitario">
                            ${precioUnitario.toFixed(2)} c/u
                        </span>
                    </div>
                </div>
                <div className="item-precio">
                    <div className="precio-total">${total.toFixed(2)}</div>
                    <div className="precio-label">Total</div>
                </div>
            </div>
        </Link>
    );
};

export default ItemPedido;