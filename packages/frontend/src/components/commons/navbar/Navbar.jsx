import React, { useState, useRef, useEffect } from "react";
import logo from '../../../assets/logo-color.png';
import {Link, useNavigate} from "react-router-dom";
import {FaBell, FaUserAlt, FaShoppingCart} from "react-icons/fa";
import {useAuth} from "../../../contexts/AuthContext.jsx";
import {useCart} from "../../../contexts/CartContext.jsx"; // ← Agregar este import
import {fetchUnread} from "../../../services/NotificationsService.js";
import './Navbar.css';

const Navbar = ({unreadCount, setUnreadCount}) => {
    const {user, logout} = useAuth();
    const {carrito} = useCart(); // ← Obtener el carrito del contexto
    const navigate = useNavigate();

    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef(null);

    // Calcular la cantidad total de items en el carrito
    const cartCount = carrito.length;

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setProfileOpen(false);
            }
        };
        const handleKey = (e) => {
            if (e.key === "Escape") setProfileOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKey);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKey);
        };
    }, []);

    const fetchUnreadCount = () => {
        if (user && user.id) {
            fetchUnread(user.id)
                .then((notifs) => {
                    setUnreadCount(notifs.length);
                })
                .catch((err) => {
                    console.error("Error fetching unread notifications:", err);
                });
        } else {
            setUnreadCount(0);
        }
    };

    useEffect(() => {
        fetchUnreadCount();
    }, [user]);

    const handleLogout = () => {
        try {
            if (typeof logout === "function") logout();
        } catch (err) {
            // manejar error si es necesario
        } finally {
            navigate("/login");
        }
    };

    return (
        <header className="navbar-background">
            <nav className="navbar-container">
                <div className="navbar-left">
                    <img src={logo} alt="Logo TiendaSol" />
                    <div className="name-brand">
                        <Link to={"/"} className="link-home">
                            <h1 className="brand-name">TiendaSol</h1>
                        </Link>
                    </div>
                </div>

                <div className="navbar-center">
                    <ul className="nav-links">
                        <li>
                            <Link to={"/vendedores/search"} className="nav-link">
                                <h3 className="link-name">Ver Tiendas</h3>
                            </Link>
                        </li>
                        {user ? (
                            <li>
                                <Link to={`/historialPedidos/${user.id}`} className="nav-link">
                                    <h3 className="link-name">Mis Pedidos</h3>
                                </Link>
                            </li>
                        ) : (
                            <li>
                                <Link to={`/login`} className="nav-link">
                                    <h3 className="link-name">Ingresar</h3>
                                </Link>
                            </li>
                        )}
                        {user?.tipo === 'vendedor' && (
                            <li>
                                <Link to={`/productos/${user.id}/search`} className="nav-link">
                                    <h3 className="link-name">Mis Productos</h3>
                                </Link>
                            </li>
                        )}
                    </ul>
                </div>

                <div className="navbar-right">
                    {/* Notificaciones con Badge */}
                    <div className="notifications">
                        <button
                            className="nav-right-button"
                            onClick={() => navigate(`/notificaciones/${user ? user.id : ''}`)}
                            aria-label="Notificaciones"
                            type="button"
                        >
                            <div className="icon-with-badge">
                                <FaBell color="black" />
                                {unreadCount > 0 && (
                                    <span className="badge badge-notifications">
                                        {unreadCount > 99 ? '99+' : unreadCount}
                                    </span>
                                )}
                            </div>
                        </button>
                    </div>

                    {/* Carrito con Badge */}
                    <div className="shopping-cart">
                        <button
                            className="nav-right-button"
                            onClick={() => navigate("/carrito")}
                            aria-label="Carrito de compras"
                            type="button"
                        >
                            <div className="icon-with-badge">
                                <FaShoppingCart color="black" />
                                {cartCount > 0 && (
                                    <span className="badge badge-cart">
                                        {cartCount > 99 ? '99+' : cartCount}
                                    </span>
                                )}
                            </div>
                        </button>
                    </div>

                    {/* Perfil */}
                    <div className="profile" ref={profileRef}>
                        <button
                            className="nav-right-button"
                            onClick={() => setProfileOpen((s) => !s)}
                            aria-haspopup="true"
                            aria-expanded={profileOpen}
                            aria-label="Perfil"
                            type="button"
                        >
                            <FaUserAlt color="black" />
                        </button>

                        {profileOpen && (
                            <div className="profile-popover" role="menu" aria-label="Opciones de perfil">
                                <ul className="popover-menu">
                                    <li role="none">
                                        <button
                                            id={"view-profile-button"}
                                            className="popover-item"
                                            role="menuitem"
                                            type="button"
                                            onClick={() => {
                                                const path = user ? `/profile/${user.id}` : `/login`;
                                                navigate(path);
                                                setProfileOpen(false);
                                            }}
                                        >
                                            Ver Perfil
                                        </button>
                                    </li>
                                    <li role="none">
                                        <button
                                            id={"logout-button"}
                                            className="popover-item"
                                            role="menuitem"
                                            onClick={handleLogout}
                                            type="button"
                                        >
                                            Cerrar sesión
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;