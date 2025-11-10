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
        <section className="tiendas-section" aria-labelledby="tiendas-heading">
            <div className="tiendas-header">
                <h2 id="tiendas-heading">Tiendas más populares</h2>
                <button
                    className="ver-todas"
                    onClick={handleVerTodas}
                    aria-label="Ver todas las tiendas"
                >
                    Ver todas →
                </button>
            </div>
            <div className="tiendas-grid" role="list">
                {vendedores.map((vendedor) => (
                    <article key={vendedor.id} role="listitem" className="tienda-card">
                        <div className="tienda-logo-container">
                            <div
                                className="tienda-logo"
                                aria-label={`Logo de ${vendedor.nombre}`}
                            >
                                {getInitials(vendedor.nombre)}
                                <div className="tienda-status-badge" aria-hidden="true"></div>
                            </div>
                        </div>
                        <h3>{vendedor.nombre}</h3>
                        <div className="tienda-rating">
                    <span aria-label={`Calificación ${vendedor.stats?.rating || 0} estrellas`}>
                        ⭐ {vendedor.stats?.rating || 0}
                    </span>
                            · {vendedor.stats?.totalSales?.toLocaleString() || 0} ventas
                        </div>
                        <div className="tienda-info">
                            {vendedor.stats?.totalProducts || 0} productos · {vendedor.location}
                        </div>
                        <button
                            onClick={() => handleVisitarTienda(vendedor)}
                            disabled={selectedTienda?.id === vendedor.id}
                            aria-label={`Visitar la tienda ${vendedor.nombre}`}
                            className={`tienda-button ${selectedTienda?.id === vendedor.id ? 'loading' : ''}`}
                        >
                            {selectedTienda?.id === vendedor.id ? 'Cargando...' : 'Visitar tienda →'}
                        </button>
                    </article>
                ))}
            </div>
        </section>

    );
};

export default TiendasGridHomePage;
