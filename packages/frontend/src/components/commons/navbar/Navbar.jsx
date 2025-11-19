import React, { useState, useRef, useEffect } from "react";
import logo from '../../../assets/logo-color.png';
import {Link, useNavigate} from "react-router-dom";
import {FaBell, FaUserAlt, FaShoppingCart, FaBars, FaTimes} from "react-icons/fa";
import {useAuth} from "../../../contexts/AuthContext.jsx";
import {useCart} from "../../../contexts/CartContext.jsx";
import {fetchUnreadCount} from "../../../services/NotificationsService.js";
import './Navbar.css';

const Navbar = ({unreadCount, setUnreadCount}) => {
    const {user, logout} = useAuth();
    const {carrito, vaciarCarrito} = useCart();
    const navigate = useNavigate();

    const [profileOpen, setProfileOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const profileRef = useRef(null);

    const cartCount = user ? carrito.length : 0;

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setProfileOpen(false);
            }
        };
        const handleKey = (e) => {
            if (e.key === "Escape") {
                setProfileOpen(false);
                setMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKey);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKey);
        };
    }, []);

    const fetchUnreadCountHandler = () => {
        if (user && user.id) {
            fetchUnreadCount(user.id)
                .then(count => {
                    setUnreadCount(count);
                })
                .catch(err => {
                    console.error("Error al obtener la cantidad de notificaciones sin leer:", err);
                });
        }
    };

    useEffect(() => {
        if (menuOpen) {
            // Guardar posición actual
            const scrollY = window.scrollY;
            document.body.classList.add('no-scroll');
            document.body.style.top = `-${scrollY}px`;
        } else {
            // Restaurar posición
            const scrollY = document.body.style.top;
            document.body.classList.remove('no-scroll');
            document.body.style.top = '';
            if (scrollY) {
                window.scrollTo(0, parseInt(scrollY || '0') * -1);
            }
        }
    }, [menuOpen]);

    useEffect(() => {
        fetchUnreadCountHandler();
    }, [user]);

    const handleLogout = () => {
        try {
            if (typeof logout === "function") logout();
        } catch (err) {
            // manejar error si es necesario
        } finally {
            vaciarCarrito();
            navigate("/login");
            setMenuOpen(false);
        }
    };

    const handleNotificationsClick = () => {
        if (!user) {
            navigate("/login");
        } else {
            navigate(`/notificaciones/${user.id}`);
        }
        setMenuOpen(false);
    };

    const handleCartClick = () => {
        if (!user) {
            navigate("/login");
        } else {
            navigate("/carrito");
        }
        setMenuOpen(false);
    };

    const closeMenu = () => {
        setMenuOpen(false);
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

                {/* Botón hamburguesa */}
                <button
                    className="hamburger-button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Menú"
                    type="button"
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Menú móvil/desktop */}
                <div className={`navbar-menu ${menuOpen ? 'menu-open' : ''}`}>
                    <div className="navbar-center">
                        <ul className="nav-links">
                            <li>
                                <Link to={"/vendedores/search"} className="nav-link" onClick={closeMenu}>
                                    <h3 className="link-name">Ver Tiendas</h3>
                                </Link>
                            </li>
                            {user ? (
                                <li>
                                    <Link to={`/historialPedidos/${user.id}`} className="nav-link" onClick={closeMenu}>
                                        <h3 className="link-name">Mis Pedidos</h3>
                                    </Link>
                                </li>
                            ) : (
                                <li>
                                    <Link to={`/login`} className="nav-link" onClick={closeMenu}>
                                        <h3 className="link-name">Ingresar</h3>
                                    </Link>
                                </li>
                            )}
                            {user?.tipo === 'VENDEDOR' && (
                                <>
                                    <li>
                                        <Link to={`/productos/${user.id}/search`} className="nav-link" onClick={closeMenu}>
                                            <h3 className="link-name">Mis Productos</h3>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to={`/producto/create`} className="nav-link" onClick={closeMenu}>
                                            <h3 className="link-name">Crear Producto</h3>
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>

                    <div className="navbar-right">
                        <div className="notifications">
                            <button
                                className="nav-right-button"
                                onClick={handleNotificationsClick}
                                aria-label="Notificaciones"
                                type="button"
                            >
                                <div className="icon-with-badge">
                                    <FaBell color="black" />
                                    {user && unreadCount > 0 && (
                                        <span className="badge badge-notifications">
                                            {unreadCount > 99 ? '99+' : unreadCount}
                                        </span>
                                    )}
                                </div>
                            </button>
                        </div>

                        <div className="shopping-cart">
                            <button
                                className="nav-right-button"
                                onClick={handleCartClick}
                                aria-label="Carrito de compras"
                                type="button"
                            >
                                <div className="icon-with-badge">
                                    <FaShoppingCart color="black" />
                                    {user && cartCount > 0 && (
                                        <span className="badge badge-cart">
                                            {cartCount > 99 ? '99+' : cartCount}
                                        </span>
                                    )}
                                </div>
                            </button>
                        </div>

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
                                                    setMenuOpen(false);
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
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
