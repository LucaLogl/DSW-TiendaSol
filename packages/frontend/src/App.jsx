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
                    <Route path="carrito/:idComprador" element={<Carrito />} />
                    <Route path="producto/create" element={<CrearProducto />} />
                    <Route path="vendedores/search" element={<StoreSearch />} />
                    <Route path="pedidos/:idPedido" element={<PedidoDetalle />} />
                    <Route path="productos/:idProducto" element={<ProductoDetalle />} />
                    <Route path="notificaciones/:idUsuario" element={<Notificaciones />} />
                    <Route path="productos/:idVendedor/search" element={<ProductSearch />} />
                    <Route path="profile/:idComprador" element={<CustomerProfile />} />
                    <Route path="profile/:idVendedor" element={<StoreProfile />} />
                    <Route path="historialPedidos/:idComprador" element={<HistorialPedidos />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
