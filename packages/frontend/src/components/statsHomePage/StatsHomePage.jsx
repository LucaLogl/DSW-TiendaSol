import React, { useState, useEffect } from "react";
import './StatsHomePage.css';

const StatsHomePage = ({ productosCount, vendedoresCount, ventasCount }) => {
    const [animatedStats, setAnimatedStats] = useState({ productos: 0, vendedores: 0, ventas: 0 });

    useEffect(() => {
        const duration = 2000;
        const steps = 60;
        const increment = {
            productos: productosCount / steps,
            vendedores: vendedoresCount / steps,
            ventas: ventasCount / steps
        };

        let step = 0;
        const timer = setInterval(() => {
            step++;
            setAnimatedStats({
                productos: Math.min(Math.floor(increment.productos * step), productosCount),
                vendedores: Math.min(Math.floor(increment.vendedores * step), vendedoresCount),
                ventas: Math.min(Math.floor(increment.ventas * step), ventasCount)
            });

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
        <div className="stats-section">
            <div className="stat-card">
                <h2>{animatedStats.productos.toLocaleString()}+</h2>
                <p>Productos disponibles</p>
            </div>
            <div className="stat-card">
                <h2>{animatedStats.vendedores.toLocaleString()}+</h2>
                <p>Vendedores verificados</p>
            </div>
            <div className="stat-card">
                <h2>{animatedStats.ventas.toLocaleString()}+</h2>
                <p>Ventas completadas</p>
            </div>
        </div>
    );
};

export default StatsHomePage;
