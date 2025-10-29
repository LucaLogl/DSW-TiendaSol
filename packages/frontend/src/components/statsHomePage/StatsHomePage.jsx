import React, { useState, useEffect } from "react";
import './StatsHomePage.css';

const StatsHomePage = ({ productosCount, vendedoresCount, ventasCount }) => {
    const [animatedStats, setAnimatedStats] = useState({ productos: 0, vendedores: 0, ventas: 0 });

    useEffect(() => {
        const duration = 2000;
        const steps = 60;
        let step = 0;

        const timer = setInterval(() => {
            step++;

            setAnimatedStats(prev => ({
                productos: Math.min(prev.productos + productosCount / steps, productosCount),
                vendedores: Math.min(prev.vendedores + vendedoresCount / steps, vendedoresCount),
                ventas: Math.min(prev.ventas + ventasCount / steps, ventasCount)
            }));

            if (step >= steps) clearInterval(timer);
        }, duration / steps);

        return () => clearInterval(timer);
    }, [productosCount, vendedoresCount, ventasCount]);

    // Skeleton mientras las stats no estén listas
    if (productosCount === 0 && vendedoresCount === 0 && ventasCount === 0) {
        return (
            <div className="stats-section">
                {[1, 2, 3].map(i => (
                    <div key={i} className="stat-card skeleton"></div>
                ))}
            </div>
        );
    }

    return (
        <section className="stats-section" aria-label="Estadísticas de la tienda">
            <div className="stat-card" role="status" aria-live="polite">
                <h2 aria-label={`Más de ${animatedStats.productos.toLocaleString()} productos disponibles`}>
                    {animatedStats.productos.toLocaleString()}+
                </h2>
                <p>Productos disponibles</p>
            </div>
            <div className="stat-card" role="status" aria-live="polite">
                <h2 aria-label={`Más de ${animatedStats.vendedores.toLocaleString()} vendedores verificados`}>
                    {animatedStats.vendedores.toLocaleString()}+
                </h2>
                <p>Vendedores verificados</p>
            </div>
            <div className="stat-card" role="status" aria-live="polite">
                <h2 aria-label={`Más de ${animatedStats.ventas.toLocaleString()} ventas completadas`}>
                    {animatedStats.ventas.toLocaleString()}+
                </h2>
                <p>Ventas completadas</p>
            </div>
        </section>
    );
};

export default StatsHomePage;
