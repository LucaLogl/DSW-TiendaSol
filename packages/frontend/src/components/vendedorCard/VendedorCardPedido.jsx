import React from "react";
import "./VendedorCardPedido.css";
import { FaRegEnvelope } from 'react-icons/fa';
import {Link} from "react-router-dom";
import { HiHome } from 'react-icons/hi2';

const VendedorCardPedido = ({ vendedor }) => {
    return (
        <div className="vendedor-card">
            <div className="vendedor-header">
                <div className="vendedor-logo">
                    {vendedor.logo ? (
                        <img src={vendedor.logo} alt={vendedor.nombre} />
                    ) : (
                        <div className="logo-placeholder">☀️</div>
                    )}
                </div>
                <div className="vendedor-info">
                    <h4>{vendedor.nombre}</h4>
                    <FaRegEnvelope color={"black"}>{vendedor.email}</FaRegEnvelope>
                </div>
            </div>
            <div className="vendedor-actions">
                <Link to={`/vendedores/${vendedor.id}`} className={"btn-tienda"}>
                    <HiHome color={"black"}>Ir a Tienda</HiHome>
                </Link>
                <button className="btn-contactar">
                    📞 Contactar
                </button>
            </div>
        </div>
    );
};

export default VendedorCardPedido;
