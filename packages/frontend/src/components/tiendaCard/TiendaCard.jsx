import "./TiendaCard.css";
import {Link, Route} from "react-router-dom";
import "../../index.css"
import ProductSearch from "../../features/search/ProductSearch.jsx";

const TiendaCard = ({tienda}) => {
    return (
        <div key={tienda.id} className="tienda-card">
            <div className="tienda-struct">
                <img
                    src={tienda.imagen || "../../assets/logo-color.png"}
                    alt={tienda.nombre}
                    className="tienda-image"
                />
                <div className="tienda-info">
                    <h3 className="tienda-name">{tienda.nombre}</h3>
                    <div className="tienda-statistics">
                        <span className="tienda-products"> {tienda.products} </span>
                        <span className="tienda-ventas"> {tienda.ventas}</span>
                        <span className="tienda-anioInicio">{new Date(tienda.fecha).getFullYear()}</span>
                    </div>
                    <div className="tienda-details">
                        <span className="tienda-ubicacion">{tienda.ubicacion}</span>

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