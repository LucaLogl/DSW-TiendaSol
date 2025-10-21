import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from "./features/Layout.jsx";
import Login from "./features/auth/Login.jsx";
import Register from "./features/auth/Register.jsx";
import CrearProducto from "./features/crearProducto/CrearProducto.jsx";
import PedidoDetalle from "./features/pedidoDetalle/PedidoDetalle.jsx";
import StoreSearch from "./features/search/StoreSearch.jsx";

function App() {
  //const [count, setCount] = useState(0)
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Layout/>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/producto/create" element={<CrearProducto />} />
            <Route path="/tiendas/search" element={<StoreSearch />} />
            <Route path={"/pedidos/:id"} element={<PedidoDetalle />} />

        </Routes>
    </BrowserRouter>
  )
}

export default App
