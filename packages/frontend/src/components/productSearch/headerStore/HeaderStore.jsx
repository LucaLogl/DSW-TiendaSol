import "./HeaderStore.css";
import {Link} from "react-router-dom";
import {FaBox, FaChartLine} from "react-icons/fa";
import {FaBoxesPacking} from "react-icons/fa6";


const HeaderStore = ({tienda}) => {
    return (
        <div className="header-store-container">
            <div className="header-store-content">
                {/* Logo */}
                <div className="store-logo-large">
                    <img
                        src={tienda.imagenPerfil}
                        alt={tienda.nombre}
                    />
                </div>

                {/* Nombre */}
                <h3 className="store-nombre">{tienda.nombre}</h3>

                {/* Spacer para empujar contenido a la derecha */}
                <div className="store-spacer"></div>

                {/* Stats */}
                <div className="store-stats-h">
                    <div className="stat-item">
                        <div className="stat-icon chart">
                            <FaChartLine/>
                        </div>
                        <div className="stat-info">
                            <p className="stat-number">{tienda.productosVendidos}</p>
                            <p className="stat-label">ventas</p>
                        </div>
                    </div>

                    <div className="stat-item">
                        <div className="stat-icon products">
                            <FaBox />
                        </div>
                        <div className="stat-info">
                            <p className="stat-number">{tienda.productosActivos}</p>
                            <p className="stat-label">activos</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default HeaderStore;