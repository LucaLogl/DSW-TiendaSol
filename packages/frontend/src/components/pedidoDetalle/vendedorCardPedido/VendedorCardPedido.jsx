import React, {useEffect, useState} from "react";
import "./VendedorCardPedido.css";
import { FaRegEnvelope, FaPhoneAlt, FaSun } from 'react-icons/fa';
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
            }
            )
            .catch((error) => {
                console.error("Error al obtener el vendedor:", error);
            });
    }, [idVendedor]);

    if (!vendedor) return <Skeleton variant={"rectangular"} height={144} animation={"fade"} ></Skeleton>;


    return (
        <div className="vendedor-card">
            <div className="vendedor-header">
                <div className="vendedor-logo">
                    {vendedor?.imagenPerfil ? (
                        <img src={vendedor.imagenPerfil } alt={vendedor.nombre} />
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
