import React from "react";
import "./VendedorCardPedido.css";
import { FaRegEnvelope, FaPhoneAlt, FaSun } from 'react-icons/fa';
import {useNavigate} from "react-router-dom";
import { HiHome } from 'react-icons/hi2';

const VendedorCardPedido = ({ vendedor }) => {
    const navigate = useNavigate();
    return (
        <div className="vendedor-card">
            <div className="vendedor-header">
                <div className="vendedor-logo">
                    {vendedor.logo ? (
                        <img src={vendedor.logo} alt={vendedor.nombre} />
                    ) : (
                        <FaSun className={"logo-placeholder"} color={"yellow"}/>
                    )}
                </div>
                <div className="vendedor-info">
                    <h4>{vendedor.nombre}</h4>
                    <div className="vendedor-info-email">
                        <FaRegEnvelope color={"black"} />
                        <span>{vendedor.email}</span>
                    </div>
                </div>
            </div>
            <div className="vendedor-actions">
                <button
                    className="btn-tienda"
                    type="button"
                    onClick={() => navigate(`/productos/${vendedor.id}/search`)}
                    aria-label={`Ver tienda de ${vendedor.nombre}`}
                >
                    <HiHome className="icon" color="black" />
                    <span className="btn-text">Ver Tienda</span>
                </button>

                <button className="btn-contactar"
                        type="button"
                        aria-label={`Contactar ${vendedor.nombre}`} >
                    <FaPhoneAlt className="icon" color="red" />
                    <span className="btn-text">Contactar</span>
                </button>
            </div>
        </div>
    );
};

export default VendedorCardPedido;
