import React, { useState, useEffect } from "react";
import './StatsHomePage.css';

const StatsHomePage = ({ productosCount, vendedoresCount, ventasCount }) => {
    const [animatedStats, setAnimatedStats] = useState({ productos: 0, vendedores: 0, ventas: 0 });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);

        const duration = 2000;
        const steps = 60;
        let step = 0;

        const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);

            setAnimatedStats({
                productos: Math.floor(easeOutQuart * productosCount),
                vendedores: Math.floor(easeOutQuart * vendedoresCount),
                ventas: Math.floor(easeOutQuart * ventasCount)
            });

            if (step >= steps) {
                setAnimatedStats({
                    productos: productosCount,
                    vendedores: vendedoresCount,
                    ventas: ventasCount
                });
                clearInterval(timer);
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [productosCount, vendedoresCount, ventasCount]);

    // Skeleton mientras no llega nada
    if (productosCount === 0 && vendedoresCount === 0 && ventasCount === 0) {
        return (
            <section className="stat-hp-section">
                <div className="stat-hp-grid">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="stat-hp-card stat-hp-skeleton">
                            <div className="stat-hp-skel-icon"></div>
                            <div className="stat-hp-skel-number"></div>
                            <div className="stat-hp-skel-label"></div>
                        </div>
                    ))}
                </div>
            </section>
        );
    }

    const stats = [
        {
            value: animatedStats.productos,
            label: "Productos disponibles",
            colorClass: "stat-hp-productos"
        },
        {
            value: animatedStats.vendedores,
            label: "Vendedores verificados",
            colorClass: "stat-hp-vendedores"
        },
        {
            value: animatedStats.ventas,
            label: "Ventas completadas",
            colorClass: "stat-hp-ventas"
        }
    ];

    return (
        <section className="stat-hp-section" aria-label="Estadísticas de la tienda">
            <div className="stat-hp-grid">
                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className={`stat-hp-card ${stat.colorClass} ${isVisible ? 'stat-hp-visible' : ''}`}
                        style={{ transitionDelay: `${index * 100}ms` }}
                        role="status"
                        aria-live="polite"
                    >
                        {/* Glow effect */}
                        <div className="stat-hp-card-glow"></div>

                        {/* Radial gradient */}
                        <div className="stat-hp-gradient-overlay"></div>

                        <div className="stat-hp-card-content">

                            <h2
                                className="stat-hp-number"
                                aria-label={`Más de ${stat.value.toLocaleString()} ${stat.label.toLowerCase()}`}
                            >
                                {stat.value.toLocaleString()}+
                            </h2>

                            <p className="stat-hp-label">
                                {stat.label}
                            </p>
                        </div>

                        <div className="stat-hp-accent-line"></div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default StatsHomePage;
