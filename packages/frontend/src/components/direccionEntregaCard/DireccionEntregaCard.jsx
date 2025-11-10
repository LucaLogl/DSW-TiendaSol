import React from "react";
import "./DireccionEntregaCard.css";
import { FaMapMarkerAlt } from "react-icons/fa";
import {RotateCw} from "lucide-react";

const DireccionEntregaCard = ({ direccion, ubicacion, handleOnChange=null, showActions=false }) => {
    if (!direccion) return null;

    return (
        <div className="direccion-card">
            <div className="direccion-header">
                <h2>Dirección de Entrega</h2>
            </div>
            <div className="direccion-content">
                <FaMapMarkerAlt color="red" className="direccion-icon" />
                <div className="direccion-info">
                    <span className="direccion-text">
                        {direccion}
                    </span>
                    <p className="direccion-text">
                        {ubicacion}
                    </p>
                </div>

                {showActions && (
                    <div className={"actions-wrapper"}>
                        <button className="ubicacion-cambiar" onClick={handleOnChange}>
                            <RotateCw size={20} />
                        </button>
                    </div>
                )}
            </div>

        </div>
    );
};

export default DireccionEntregaCard;
