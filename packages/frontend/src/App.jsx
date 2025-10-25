import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from "./features/Layout.jsx";
import Login from "./features/auth/Login.jsx";
import Register from "./features/auth/Register.jsx";
import CrearProducto from "./features/crearProducto/CrearProducto.jsx";
import PedidoDetalle from "./features/pedidoDetalle/PedidoDetalle.jsx";
import StoreSearch from "./features/search/StoreSearch.jsx";
import Notificaciones from "./features/notificaciones/Notificaciones.jsx";
import ProductSearch from "./features/search/ProductSearch.jsx";
import HomePage from "./features/homePage/HomePage.jsx";


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route path="homePage" element={< HomePage />} />
                    <Route index element={null} />
                    <Route path="login" element={<Login />} />
                    <Route path="register" element={<Register />} />
                    <Route path="producto/create" element={<CrearProducto />} />
                    <Route path="tiendas/search" element={<StoreSearch />} />
                    <Route path="pedidos/:id" element={<PedidoDetalle />} />
                    <Route path="notificaciones" element={<Notificaciones />} />
                    <Route path="tiendas/productos/search" element={<ProductSearch />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}


export default App;
