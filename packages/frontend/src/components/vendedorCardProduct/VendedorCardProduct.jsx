import {FaSun} from "react-icons/fa";
import React from "react";

import "./VendedorCardProduct.css";

const VendedorCardProduct = ({vendedor, handleVerTienda}) => {
    return(
        <div className="producto-vendedor">
            <span className="vendedor-label">Vendido por:</span>
            <div className="vendedor-info">
                <div className="vendedor-logo">
                    {vendedor?.imagenPerfil ? (
                        <img src={vendedor?.imagenPerfil} alt={vendedor?.nombre} />
                    ) : (
                        <FaSun className={"logo-placeholder"} color={"yellow"}/>
                    )}
                </div>
                <span className="vendedor-nombre">{vendedor?.nombre}</span>
                <button className="btn-ver-tienda" onClick={handleVerTienda}>
                    Ver Tienda
                </button>
            </div>
        </div>
    );
};

export default VendedorCardProduct;