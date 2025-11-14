import React, {useEffect, useState} from "react";
import { Package } from "lucide-react";
import { FaSpinner } from "react-icons/fa";
import FiltroHistorialPedidos from "../../components/historialPedidos/filtroHistorialPedidos/FiltroHistorialPedidos";
import ListaHistorialPedidos from "../../components/historialPedidos/listaHistorialPedidos/ListaHistorialPedidos";
import {obtenerPedidosDe} from "../../services/UsersService.js";
import {useAuth} from "../../contexts/AuthContext.jsx";
import Loader from "../../components/commons/Loader/Loader.jsx";
import "./HistorialPedidos.css";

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
                setError("No se pudieron cargar los pedidos");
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

                <div className={loading ? "loading-container center-loader" : "loading-container"}>
                    {loading ? (
                        <Loader message="Cargando pedidos..." />
                    ) : error ? (
                        <p className="error-message">{error}</p>
                    ) : (
                    <ListaHistorialPedidos
                        orders={pedidos}
                        aria-labelledby="order-history-title"
                        filter={filter}
                    />
                )}
                </div>
            </div>
        </div>

    );
};

export default HistorialPedidos;
