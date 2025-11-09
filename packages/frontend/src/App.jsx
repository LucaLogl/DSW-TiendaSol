import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from "./features/Layout.jsx";
import AuthLayout from "./features/AuthLayout.jsx";
import Login from "./features/auth/Login/Login.jsx";
import Register from "./features/auth/Register/Register.jsx";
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
                {/* Layout con Navbar y Footer */}
                <Route path="/" element={<Layout />}>
                    <Route index element={<HomePage />} />
                    <Route path="carrito" element={<Carrito />} />
                    <Route path="producto/create" element={<CrearProducto />} />
                    <Route path="vendedores/search" element={<StoreSearch />} />
                    <Route path="pedidos/:id" element={<PedidoDetalle />} />
                    <Route path="productos/:id" element={<ProductoDetalle />} />
                    <Route path="notificaciones/:id" element={<Notificaciones />} />
                    <Route path="productos/:idVendedor/search" element={<ProductSearch />} />
                    <Route path="profile/:id" element={<CustomerProfile />} />
                    <Route path="historialPedidos/:id" element={<HistorialPedidos />} />
                </Route>

                {/* Layout sin Navbar ni Footer */}
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
