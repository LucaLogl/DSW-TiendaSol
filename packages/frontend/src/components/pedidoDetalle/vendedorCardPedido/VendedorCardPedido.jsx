import React, {useEffect, useState} from "react";
import "./VendedorCardPedido.css";
import { FaRegEnvelope, FaPhoneAlt, FaStore } from 'react-icons/fa';
import {useNavigate} from "react-router-dom";
import { HiHome } from 'react-icons/hi2';
import {getUser} from "../../../services/UsersService.js";
import {Skeleton} from "@mui/material";

const VendedorCardPedido = ({ idVendedor }) => {
    const navigate = useNavigate();
    const [vendedor, setVendedor] = useState(null);

    useEffect(() => {
        if (!idVendedor) return;

        getUser(idVendedor)
            .then((data) => {
                setVendedor(data);
            })
            .catch((error) => {
                console.error("Error al obtener el vendedor:", error);
            });
    }, [idVendedor]);

    if (!vendedor) {
        return (
            <div className="vendedor-card-skeleton">
                <Skeleton variant="rectangular" height={100} animation="wave" style={{ borderRadius: '20px' }} />
            </div>
        );
    }

    return (
        <div className="vendedor-card-nuevo">
            <div className="vendedor-badge-nuevo">
                <FaStore /> Vendedor
            </div>

            <div className="vendedor-header-nuevo">
                <div className="vendedor-avatar-nuevo">
                    {vendedor?.imagenPerfil ? (
                        <img src={vendedor.imagenPerfil} alt={vendedor.nombre} />
                    ) : (
                        <div className="avatar-placeholder">
                            {vendedor.nombre.charAt(0).toUpperCase()}
                        </div>
                    )}
                    <div className="vendedor-status-nuevo"></div>
                </div>
                <div className="vendedor-info-nuevo">
                    <h4>{vendedor.nombre}</h4>
                    <div className="vendedor-email">
                        <FaRegEnvelope />
                        <span>{vendedor.email}</span>
                    </div>
                </div>
            </div>

            <div className="vendedor-actions-nuevo">
                <button
                    className="btn-tienda-nuevo"
                    type="button"
                    onClick={() => navigate(`/productos/${vendedor.id}/search`)}
                    aria-label={`Ver tienda de ${vendedor.nombre}`}
                >
                    <HiHome className="icon" />
                    <span>Ver Tienda</span>
                </button>

                <button
                    className="btn-contactar-nuevo"
                    type="button"
                    aria-label={`Contactar ${vendedor.nombre}`}
                    onClick={() => {
                        window.location.href = `mailto:${vendedor.email}?subject=Consulta%20sobre%20mi%20pedido&body=Hola%20${vendedor.nombre},`;
                    }}
                >
                    <FaRegEnvelope className="icon" />
                    <span>Contactar</span>
                </button>
            </div>
        </div>
    );
};

export default VendedorCardPedido;