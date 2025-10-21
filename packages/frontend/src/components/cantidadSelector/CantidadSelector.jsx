import React from "react";
import "./CantidadSelector.css";

const CantidadSelector = ({ cantidad, setCantidad, max = 99, min = 1 }) => {
    const handleIncrement = () => {
        if (cantidad < max) {
            setCantidad(cantidad + 1);
        }
    };

    const handleDecrement = () => {
        if (cantidad > min) {
            setCantidad(cantidad - 1);
        }
    };

    const handleChange = (e) => {
        const value = parseInt(e.target.value);
        if (!isNaN(value) && value >= min && value <= max) {
            setCantidad(value);
        }
    };

    return (
        <div className="cantidad-selector">
            <button
                type="button"
                className="cantidad-btn"
                onClick={handleDecrement}
                disabled={cantidad <= min}
            >
                −
            </button>
            <input
                type="number"
                className="cantidad-input"
                value={cantidad}
                onChange={handleChange}
                min={min}
                max={max}
                readOnly
            />
            <button
                type="button"
                className="cantidad-btn"
                onClick={handleIncrement}
                disabled={cantidad >= max}
            >
                +
            </button>
        </div>
    );
};

export default CantidadSelector;