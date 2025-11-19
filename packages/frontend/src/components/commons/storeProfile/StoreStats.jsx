import React from 'react';
import StatCard from './StatCard.jsx';
import { Package, TrendingUp } from 'lucide-react';

export default function StoreStats({ stats }) {

    const statConfig = [
        { icon: <TrendingUp color={"var(--primary-blue)"} size={24} />, label: "Ventas totales", key: "productosVendidos", color: "blue" },
        { icon: <Package color={"var(--secondary-yellow)"} size={24}/>, label: "Productos activos", key: "productosActivos", color: "orange" },
    ];

    return (
        <div className="store-stats">
            {statConfig.map(stat => (
                <StatCard
                    key={stat.key}
                    icon={stat.icon}
                    value={stats?.[stat.key]}
                    label={stat.label}
                    color={stat.color}
                />
            ))}
        </div>
    );
}