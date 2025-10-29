import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TiendasGridHomePage.css";

const TiendasGridHomePage = ({ vendedores }) => {
    const [selectedTienda, setSelectedTienda] = useState(null);
    const navigate = useNavigate();

    const getInitials = (nombre) => {
        return nombre
            .split(' ')
            .map(n => n[0])
            .join('')
            .slice(0, 2)
            .toUpperCase();
    };

    const handleVisitarTienda = (vendedor) => {
        setSelectedTienda(vendedor);
        setTimeout(() => {
            navigate(`/productos/${vendedor.id}/search`);
            setSelectedTienda(null);
        }, 300);
    };

    const handleVerTodas = () => {
        navigate('/vendedores/search');
    };

    if (!vendedores || vendedores.length === 0) {
        return (
            <div className="tiendas-section">
                <div className="tiendas-header">
                    <h2>Tiendas más populares</h2>
                </div>
                <div className="tiendas-grid">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="tienda-card skeleton"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="tiendas-section">
            <div className="tiendas-header">
                <h2>Tiendas más populares</h2>
                <span
                    className="ver-todas"
                    onClick={handleVerTodas}
                    style={{ cursor: 'pointer' }}
                >
                    Ver todas →
                </span>
            </div>
            <div className="tiendas-grid">
                {vendedores.map((vendedor) => (
                    <div key={vendedor.id} className="tienda-card">
                        <div className="tienda-logo-container">
                            <div className="tienda-logo">
                                {getInitials(vendedor.nombre)}
                                <div className="tienda-status-badge"></div>
                            </div>
                        </div>
                        <h3>{vendedor.nombre}</h3>
                        <div className="tienda-rating">
                            ⭐ {vendedor.stats?.rating || 0} · {vendedor.stats?.totalSales?.toLocaleString() || 0} ventas
                        </div>
                        <div className="tienda-info">
                            {vendedor.stats?.totalProducts || 0} productos · {vendedor.location}
                        </div>
                        <button
                            onClick={() => handleVisitarTienda(vendedor)}
                            disabled={selectedTienda?.id === vendedor.id}
                            className={`tienda-button ${selectedTienda?.id === vendedor.id ? 'loading' : ''}`}
                        >
                            {selectedTienda?.id === vendedor.id ? 'Cargando...' : 'Visitar tienda →'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TiendasGridHomePage;
