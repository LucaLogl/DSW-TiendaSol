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
            <div className="item-pedido-nuevo">
                <div className="item-imagen-nuevo">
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
                    <div className="cantidad-badge-nuevo">{cantidad}x</div>
                </div>

                <div className="item-info-nuevo">
                    <h4>{nombreProducto}</h4>
                    <p className="precio-unitario-nuevo">${precioUnitario.toFixed(2)} c/u</p>
                </div>

                <div className="item-precio-nuevo">
                    <div className="precio-total-nuevo">${total.toFixed(2)}</div>
                    <div className="precio-label-nuevo">TOTAL</div>
                </div>
            </div>
        </Link>
    );
};

export default ItemPedido;