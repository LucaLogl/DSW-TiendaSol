import React, {useEffect, useState} from "react";
import { Package } from "lucide-react";

import FiltroHistorialPedidos from "../../components/filtroHistorialPedidos/FiltroHistorialPedidos";
import ListaHistorialPedidos from "../../components/listaHistorialPedidos/ListaHistorialPedidos";

import "./HistorialPedidos.css";
import {obtenerPedidosDe} from "../../services/UsersService.js";
import {useAuth} from "../../contexts/AuthContext.jsx";

const HistorialPedidos = () => {
    const { user } = useAuth();
    const [filter, setFilter] = useState(null);
    const [pedidos, setPedidos] = useState([]);
    const [loading, setLoading] = useState(false);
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
                setError('No se pudieron cargar los pedidos');
                setPedidos([]);
            })
            .finally(() => setLoading(false));
    }, [filter]);

    return (
        <div className="page-container" role="main">
            <div className="order-history">
                <div className="header">
                    <Package className="header-icon" size={36} aria-hidden="true" />
                    <h1 id="order-history-title">Historial de Pedidos</h1>
                </div>

                <FiltroHistorialPedidos
                    filter={filter}
                    setFilter={setFilter}
                    aria-labelledby="order-history-title"
                />

                <ListaHistorialPedidos
                    orders={pedidos}
                    aria-labelledby="order-history-title"
                    filter={filter}
                />

            </div>
        </div>

    );
};

export default HistorialPedidos;
