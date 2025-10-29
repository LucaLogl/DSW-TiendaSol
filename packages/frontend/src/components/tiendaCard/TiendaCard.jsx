import "./TiendaCard.css";
import {Link, Route} from "react-router-dom";
import "../../index.css"
import ProductSearch from "../../features/search/ProductSearch.jsx";

const TiendaCard = ({tienda}) => {
    return (
        <div key={tienda.id} className="tienda-card">
            <div className="tienda-struct">
                <img
                    src={tienda.imagenPerfil || "../../assets/logo-color.png"}
                    alt={tienda.nombre}
                    className="tienda-image"
                />
                <div className="tienda-info">
                    <h3 className="tienda-name">{tienda.nombre}</h3>
                    <div className="tienda-statistics">

                        <div className="tienda-stat-row">
                            <div className="tienda-stat">
                                <p className="tienda-stat-number">{tienda.productosActivos}</p>
                                <p className="tienda-stat-desc">Productos activos</p>
                            </div>

                            <div className="tienda-stat">
                                <p className="tienda-stat-number">{tienda.productosVendidos}</p>
                                <p className="tienda-stat-desc">Productos vendidos</p>
                            </div>
                        </div>

                    </div>

                    <div className="tienda-details">
                        <span className="tienda-ubicacion">{tienda.direccion}</span>

                    </div>
                    <div className="ver-tienda">
                        <span className="ver-detalles">
                        <Link to={`/productos/${tienda.id}/search`} className="link-no-style">Ver Tienda</Link>
                    </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TiendaCard