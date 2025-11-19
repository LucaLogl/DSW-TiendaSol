import React, {useEffect, useState} from "react";
import { Package } from "lucide-react";
import FiltroHistorialPedidos from "../../components/historialPedidos/filtroHistorialPedidos/FiltroHistorialPedidos";
import ListaHistorialPedidos from "../../components/historialPedidos/listaHistorialPedidos/ListaHistorialPedidos";
import {obtenerPedidosDe} from "../../services/UsersService.js";
import {useAuth} from "../../contexts/AuthContext.jsx";
import SkeletonCard from "../../components/historialPedidos/skeletonCard/SkeletonCard";
import EmptyState from "../../components/historialPedidos/emptyState/EmptyState.jsx";
import "./HistorialPedidos.css";

const HistorialPedidos = () => {
    const { user } = useAuth();
    const [filter, setFilter] = useState(null);
    const [pedidos, setPedidos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [transitioning, setTransitioning] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!user?.id) return;

        setLoading(true);
        setError(null);

        obtenerPedidosDe(user.id, filter)
            .then((data) => {
                const orders = Array.isArray(data) ? data : (data?.pedidos ?? []);
                setPedidos(orders);
            })
            .catch((err) => {
                console.error(err);
                setError("No se pudieron cargar los pedidos");
                setPedidos([]);
            })
            .finally(() => setLoading(false));
    }, [user?.id]);


    const handleFilterChange = (newFilter) => {
        if (filter === newFilter) return;

        setTransitioning(true);
        setFilter(newFilter);
        setError(null);

        obtenerPedidosDe(user.id, newFilter)
            .then((data) => {
                const orders = Array.isArray(data) ? data : (data?.pedidos ?? []);
                setPedidos(orders);
            })
            .catch((err) => {
                console.error(err);
                setError("No se pudieron cargar los pedidos");
                setPedidos([]);
            })
            .finally(() => {
                setTimeout(() => setTransitioning(false), 300);
            });
    };

    return (
        <div className="page-container" role="main">
            <div className="order-history">
                <div className="header">
                    <div className="header-icon-wrapper">
                        <Package size={36} aria-hidden="true" />
                    </div>
                    <h1 id="order-history-title">Historial de Pedidos</h1>
                </div>

                <FiltroHistorialPedidos
                    filter={filter}
                    setFilter={handleFilterChange}
                    isLoading={transitioning}
                    aria-labelledby="order-history-title"
                />

                <div className={`orders-wrapper ${transitioning ? 'transitioning' : ''}`}>
                    {loading ? (
                        <>
                            <SkeletonCard />
                            <SkeletonCard />
                            <SkeletonCard />
                        </>
                    ) : error ? (
                        <p className="error-message">{error}</p>
                    ) : pedidos.length === 0 ? (
                        <EmptyState filter={filter} />
                    ) : (
                        <ListaHistorialPedidos
                            orders={pedidos}
                            aria-labelledby="order-history-title"
                            esVendedor={user.tipo?.toLowerCase() === "vendedor"}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default HistorialPedidos;