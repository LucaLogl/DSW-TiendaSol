import { Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { useState } from 'react';

const ProductCard = ({ producto }) => {
    const {
        id,
        nombre,
        titulo,
        descripcion,
        precio,
        moneda = 'ARS',
        stock,
        categorias = [],
        imagenes = [],
        vendidos = 0,
        vendedor = {}
    } = producto;


    const nombreVendedor = vendedor?.nombre || 'Sin Vendedor';


    const [imageError, setImageError] = useState(false);

    const MONEDAS = {
        PESOS_ARG: 'PESOS_ARG',
        DOLAR_USA: 'DOLAR_USA',
        REAL: 'REAL',
    };

    const formatPrecio = (precio, moneda) => {
        console.log("moneda:", moneda);
        console.log("valor real:", MONEDAS[moneda]);
        switch (moneda) {
            case MONEDAS.PESOS_ARG:
                return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(precio);
            case MONEDAS.DOLAR_USA:
                return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', currencyDisplay: 'code' }).format(precio);
            case MONEDAS.REAL:
                return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL'}).format(precio);
            default:
                return `${moneda} ${precio.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
        }
    };

    const handleVerProducto = () => {
        console.log('Ver producto:', id); // DESPUES CAMBIAR
    };

    return (
        <div className="product-card">
            {/* Imagen */}
            <div className="product-image">
                {imagenes.length > 0 && !imageError ? (
                    <img
                        src={imagenes[0]}
                        alt={titulo || nombre}
                        onError={() => setImageError(true)}
                    />
                ) : (
                    <div className="product-image-placeholder">
                        <ImageIcon size={64} />
                    </div>
                )}
            </div>

            <div className="product-info">
                <div className="product-header">
                    <div className="product-titles">
                        <h3>{nombre}</h3>
                        {(titulo || descripcion) && (
                            <p className="product-subtitle">{titulo || descripcion}</p>
                        )}
                    </div>
                    {categorias.length > 0 && (
                        <span className="category-badge">{categorias[0]}</span>
                    )}
                </div>

                <div className="product-price-stock">
                    <span className="price">{formatPrecio(precio, moneda)}</span>
                    <span className="stock-badge" data-available={stock > 0}>
            {stock > 0 ? `Stock: ${stock}` : 'Sin stock'}
          </span>
                </div>

                <div className="product-vendedor-vendidos">
                    <span>Vendedor: {nombreVendedor}</span>
                    <span>{vendidos} vendidos</span>
                </div>

                <div>
                    <Link
                        to={`/productos/${producto.id}`}
                        className={`go-to-product-btn ${stock === 0 ? 'disabled' : ''}`}
                    >
                        {stock > 0 ? 'Ver Producto' : 'Sin stock'}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
