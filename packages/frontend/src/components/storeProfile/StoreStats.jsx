import React from 'react';
import StatCard from './StatCard';
import { Package, TrendingUp, Star } from 'lucide-react';


export default function StoreStats({ stats }) {

    const statConfig = [
        { icon: <TrendingUp />, label: "Ventas totales", key: "totalSales", color: "blue" },
        { icon: <Package />, label: "Productos activos", key: "activeProducts", color: "orange" },
        { icon: (
                <div className="stars">{[...Array(5)].map((_, i) => <Star key={i} className="star" />)}</div>
            ),
            label: "Calificación tienda", key: "rating", color: "yellow"
        },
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
