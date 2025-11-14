import React, { useState, useEffect } from "react";
import "./ProductoDetalle.css";
import { useParams, useNavigate, Link } from "react-router-dom";
import ProductCarousel from "../../components/productoDetalle/productCarousel/ProductCarousel";
import CantidadSelector from "../../components/commons/cantidadSelector/CantidadSelector";
import ModalWarning from "../../components/commons/modalWarning/ModalWarning.jsx";
import {useCart} from "../../contexts/CartContext.jsx";
import {useAuth} from "../../contexts/AuthContext.jsx";
import {fetchProducto} from "../../services/ProductService.js";
import VendedorCardProduct from "../../components/productoDetalle/vendedorCardProduct/VendedorCardProduct.jsx";
import {getUser} from "../../services/UsersService.js";
import SuccessAlert from "../../components/notificaciones/successAlert/SuccessAlert.jsx";
import ErrorAlert from "../../components/productoDetalle/errorAlert/ErrorAlert.jsx";
import Loader from "../../components/commons/Loader/Loader.jsx";
import {FaInfoCircle} from "react-icons/fa";

const ProductoDetalle = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth(); // Obtener usuario logueado
    const [producto, setProducto] = useState(null);
    const [vendedor, setVendedor] = useState(null);
    const [showAlert, setShowAlert] = useState(false);
    const [showErrorAlert, setShowErrorAlert] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [warningModal, setWarningModal] = useState(false);
    const cart = useCart();
    const {carrito, checkVendedor, agregarProducto, vaciarCarrito} = cart;
    const [cantidad, setCantidad] = useState(1);

    useEffect(() => {
        cargarProducto(id);
    }, [id]);

    const cargarProducto = (id) => {
        fetchProducto(id)
            .then(producto => setProducto(producto))
            .catch(error => console.log(error));
    };

    const fetchVendedor = (id) => {
        getUser(id)
            .then(data => {
                setVendedor(data);
                console.log("Vendedor cargado:", data);
            })
            .catch((err) => console.error("Error al cargar vendedor:", err));
    };

    useEffect(() => {
        if (producto?.vendedor) {
            fetchVendedor(producto.vendedor);
        }
    }, [producto]);

    // Validar si el usuario es el vendedor del producto
    const esVendedorDelProducto = () => {
        return user && producto && user.id === producto.vendedor;
    };

    // Validar stock disponible
    const validarStock = () => {
        // Verificar cuántos items de este producto ya están en el carrito
        const itemEnCarrito = carrito.find(item => item.id === producto.id);
        const cantidadEnCarrito = itemEnCarrito ? itemEnCarrito.cantidad : 0;
        const cantidadTotal = cantidadEnCarrito + cantidad;

        return cantidadTotal <= producto.stock;
    };

    const handleAgregarCarrito = () => {

        // Validación 2: Vendedor intentando comprar sus propios productos
        if (esVendedorDelProducto()) {
            setErrorMessage("No puedes agregar tus propios productos al carrito");
            setShowErrorAlert(true);
            return;
        }

        // Validación 3: Stock insuficiente
        if (!validarStock()) {
            const itemEnCarrito = cart.carrito.find(item => item.id === producto.id);
            const cantidadEnCarrito = itemEnCarrito ? itemEnCarrito.cantidad : 0;
            const stockDisponible = producto.stock - cantidadEnCarrito;

            setErrorMessage(
                stockDisponible > 0
                    ? `Solo quedan ${stockDisponible} unidades disponibles (ya tienes ${cantidadEnCarrito} en el carrito)`
                    : "Ya tienes todo el stock disponible en el carrito"
            );
            setShowErrorAlert(true);
            return;
        }

        //Validacion 4: Mismo Vendedor
        if(!checkVendedor(vendedor.id)){
            setWarningModal(true);
            return;
        }

        // Si pasa todas las validaciones, agregar al carrito
        cart.agregarProducto(producto, cantidad);
        setShowAlert(true);
    };

    const handleComprarAhora = () => {
        // Aplicar las mismas validaciones
        if (!user) {
            setErrorMessage("Debes iniciar sesión para realizar una compra");
            setShowErrorAlert(true);
            setTimeout(() => navigate("/login"), 2000);
            return;
        }

        if (esVendedorDelProducto()) {
            setErrorMessage("No puedes comprar tus propios productos");
            setShowErrorAlert(true);
            return;
        }

        if (!validarStock()) {
            setErrorMessage("Stock insuficiente para la cantidad solicitada");
            setShowErrorAlert(true);
            return;
        }

        if(!checkVendedor(vendedor.id)){
            setWarningModal(true);
            return;
        }

        // Si pasa todas las validaciones
        cart.agregarProducto(producto, cantidad);
        navigate("/carrito");
    };

    const handleVerTienda = () => {
        navigate(`/productos/${vendedor.id}/search`);
    };

    if (!producto) {
        return <Loader message="Cargando producto..." />;
    }

    const handleResolve = () => {
        // Vaciar el carrito y agregar el nuevo producto
        vaciarCarrito();
        agregarProducto(producto, cantidad);
        setWarningModal(false);
        setShowAlert(true);
    };

    const handleClose = () => {
        setWarningModal(false);
    }


    return (
        <div className="producto-detalle-container">
            {/* Alertas */}
            {showAlert && (
                <SuccessAlert
                    message="Producto agregado al carrito correctamente"
                    onClose={() => setShowAlert(false)}
                    duration={5000}
                >
                    Seguir comprando en
                    <Link to={`/productos/${vendedor.id}/search`}> {vendedor.nombre}</Link>
                </SuccessAlert>
            )}

            {showErrorAlert && (
                <ErrorAlert
                    message={errorMessage}
                    onClose={() => setShowErrorAlert(false)}
                    duration={5000}
                />
            )}

            <ModalWarning
                open={warningModal}
                handleClose={handleClose}
                handleResolve={handleResolve}
                vendedorAntiguo={carrito[0]?.vendedor.nombre}
            />

            <div className="producto-content">
                {/* Columna Izquierda - Imágenes */}
                <div className="producto-left">
                    <ProductCarousel producto={producto} />
                </div>

                {/* Columna Derecha - Información */}
                <div className="producto-right">
                    <div className="producto-info-card">
                        <h1 className="producto-titulo">{producto.nombre}</h1>

                        {/* Mensaje si es el vendedor */}
                        {esVendedorDelProducto() && (
                            <div className="vendedor-warning">
                                <FaInfoCircle className={"vendedor-warning-icon"} color={"#0000FF"}></FaInfoCircle>
                                <h3 className={"vendedor-warning-title"}>Este es tu producto, no puedes comprarlo</h3>
                            </div>
                        )}

                        {/* Precio */}
                        <div className="producto-precio-container">
                            <span className="precio-label">Precio:</span>
                            <span className="producto-precio">
                                ${producto.precio.toLocaleString('es-AR', { minimumFractionDigits: 3 })}
                            </span>
                        </div>

                        {/* Stock */}
                        <div className="producto-stock">
                            <span className="stock-label">Disponibilidad:</span>
                            <span className={`stock-badge ${producto.stock === 0 ? 'sin-stock' : ''}`}>
                                {producto.stock > 0 ? `En stock (${producto.stock})` : 'Sin stock'}
                            </span>
                        </div>

                        {/* Cantidad */}
                        {!esVendedorDelProducto() && producto.stock > 0 && (
                            <div className="producto-cantidad">
                                <span className="cantidad-label">Cantidad:</span>
                                <CantidadSelector
                                    cantidad={cantidad}
                                    setCantidad={setCantidad}
                                    max={producto.stock}
                                />
                            </div>
                        )}

                        {/* Botones de Acción */}
                        {!esVendedorDelProducto() && producto.stock > 0 && (
                            <div className="producto-acciones">
                                <button
                                    className="btn-agregar-carrito"
                                    onClick={handleAgregarCarrito}
                                >
                                    Agregar al Carrito
                                </button>
                                <button
                                    className="btn-comprar-ahora"
                                    onClick={handleComprarAhora}
                                >
                                    Comprar Ahora
                                </button>
                            </div>
                        )}

                        {/* Vendedor */}
                        <VendedorCardProduct
                            handleVerTienda={handleVerTienda}
                            vendedor={vendedor}
                        />

                        {/* Descripción del Producto */}
                        <div className="producto-descripcion">
                            <h3>Descripción del Producto</h3>
                            <p>{producto.descripcion}</p>

                            <h4>Características principales:</h4>
                            <ul>
                                {producto.categorias.map((caracteristica, index) => (
                                    <li key={index}>{caracteristica}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductoDetalle;