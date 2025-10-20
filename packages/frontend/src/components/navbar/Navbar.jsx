import React, { useState, useRef, useEffect } from "react";
import logo from '../../assets/logo-color.png';
import {Link, useNavigate} from "react-router-dom";
import {FaBell, FaRegUserCircle, FaShoppingCart} from "react-icons/fa";
import {useAuth} from "../../features/AuthContext.jsx";
import './Navbar.css';


const Navbar = () => {

    const {user, logout} = useAuth();
    const navigate = useNavigate();

    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef(null);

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

    const handleLogout =  () => {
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
                    <img src={logo}
                         alt="Logo TiendaSol"
                    />
                    <div className="name-brand">
                        <Link to={"/"} className="link-home">
                            <h1 className="brand-name">TiendaSol</h1>
                        </Link>
                    </div>
                </div>

                <div className="navbar-center">
                    <ul className="nav-links">
                        <li>
                            <Link to={"/usuarios/vendedores"} className="nav-link">
                                <h3 className="link-name">Ver Tiendas</h3>
                            </Link>
                        </li>
                        {user ? (
                            <li>
                                <Link to={`/usuarios/${user.id}/pedidos`} className="nav-link">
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
                        {user?.type === 'vendedor' && (
                            <li>
                                <Link to={`/usuarios/vendedores/${user.id}`} className="nav-link">
                                    <h3 className="link-name">Mis Productos</h3>
                                </Link>
                            </li>
                        )}

                    </ul>
                </div>

                <div className="navbar-right">
                    <div className="notifications">
                        <Link to={"/"} className={"notifications-button"} aria-label="Notificaciones">
                            <FaBell color="black" />
                        </Link>
                    </div>

                    <div className="shopping-cart">
                        <Link to="/carrito" className="shopping-cart-button" aria-label="Carrito">
                            <FaShoppingCart color="black" />
                        </Link>
                    </div>

                    <div className="profile" ref={profileRef}>
                        <button
                            className="profile-button"
                            onClick={() => setProfileOpen((s) => !s)}
                            aria-haspopup="true"
                            aria-expanded={profileOpen}
                            aria-label="Perfil"
                            type="button"
                        >
                            <FaRegUserCircle color="black" />
                        </button>

                        {profileOpen && (
                            <div className="profile-popover" role="menu" aria-label="Opciones de perfil">
                                <ul className="popover-menu">
                                    <li role="none">
                                        <Link
                                            to={user ? `/usuarios/${user.id}` : `/login`}
                                            className="popover-item"
                                            id={"profile-link"}
                                            role="menuitem"
                                            onClick={() => setProfileOpen(false)}
                                        >
                                            Ver Perfil
                                        </Link>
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

