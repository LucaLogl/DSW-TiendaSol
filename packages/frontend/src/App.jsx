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
import CustomerProfile from "./features/userProfile/CustomerProfile.jsx";
import HistorialPedidos from "./features/historialPedidos/HistorialPedidos.jsx";
import StoreProfile from "./features/userProfile/StoreProfile.jsx";
import ProductoDetalle from "./features/productoDetalle/ProductoDetalle.jsx";
import Carrito from "./features/carrito/Carrito.jsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={< HomePage />} />
                    <Route path="login" element={<Login />} />
                    <Route path="register" element={<Register />} />
                    <Route path="carrito" element={<Carrito />} />
                    <Route path="producto/create" element={<CrearProducto />} />
                    <Route path="vendedores/search" element={<StoreSearch />} />
                    <Route path="pedidos/:id" element={<PedidoDetalle />} />
                    <Route path="productos/:id" element={<ProductoDetalle />} />
                    <Route path="notificaciones" element={<Notificaciones />} />
                    <Route path="users/vendedores/:idVendedor/productos/search" element={<ProductSearch />} />
                    <Route path="users/comprador/:id/profile" element={<CustomerProfile />} />
                    <Route path="users/:id/historialPedidos" element={<HistorialPedidos />} />
                    <Route path="users/vendedores/:id/profile" element={<StoreProfile />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;


/*

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={< HomePage />} />
                    <Route path="login" element={<Login />} />
                    <Route path="register" element={<Register />} />
                    <Route path="carrito/:id" element={<Carrito />} />
                    <Route path="producto/create" element={<CrearProducto />} />
                    <Route path="vendedores/search" element={<StoreSearch />} />
                    <Route path="pedidos/:id" element={<PedidoDetalle />} />
                    <Route path="productos/:id" element={<ProductoDetalle />} />
                    <Route path="notificaciones/:id" element={<Notificaciones />} />
                    <Route path="users/vendedores/:idVendedor/productos/search" element={<ProductSearch />} />
                    <Route path="users/comprador/:id/profile" element={<CustomerProfile />} />
                    <Route path="users/:id/historialPedidos" element={<HistorialPedidos />} />
                    <Route path="users/vendedores/:id/profile" element={<StoreProfile />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}















* */