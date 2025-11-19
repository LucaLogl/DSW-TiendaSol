import { Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import './ProductCardHorizontal.css';
import { useState } from 'react';

const ProductCardHorizontal = ({ producto }) => {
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
        PESO_ARG: 'PESOS_ARG',
        DOLAR_USA: 'DOLAR_USA',
        REAL: 'REAL',
    };

    const formatPrecio = (precio, moneda) => {
        switch (moneda) {
            case MONEDAS.PESO_ARG:
                return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', currencyDisplay: 'code' }).format(precio);
            case MONEDAS.DOLAR_USA:
                return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', currencyDisplay: 'code' }).format(precio);
            case MONEDAS.REAL:
                return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', currencyDisplay: 'code'  }).format(precio);
            default:
                return `${moneda} ${precio.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
        }
    };

    return (
        <div className="product-card-horizontal">
            {/* Imagen */}
            <div className="product-image-horizontal">
                {imagenes.length > 0 && !imageError ? (
                    <img
                        src={imagenes[0]}
                        alt={titulo || nombre}
                        onError={() => setImageError(true)}
                    />
                ) : (
                    <div className="product-image-placeholder">
                        <ImageIcon size={48} />
                    </div>
                )}
            </div>

            <div className="product-info-horizontal">
                <div className="product-header-horizontal">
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

                <div className="product-details-horizontal">
                    <div className="product-price-section">
                        <span className="price">{formatPrecio(precio, moneda)}</span>
                        <div className="product-meta">
                            <span className="stock-badge" data-available={stock > 0}>
                                {stock > 0 ? `Stock: ${stock}` : 'Sin stock'}
                            </span>
                            <span className="vendidos-badge">{vendidos} vendidos</span>
                        </div>
                    </div>

                    <div className="product-actions-horizontal">
                        <span className="vendedor-name">Vendedor: {nombreVendedor}</span>
                        {stock > 0 ? (
                            <Link to={`/productos/${producto.id}`} className="go-to-product-btn">
                                Ver Producto
                            </Link>
                        ) : (
                            <button className="go-to-product-btn disabled" disabled>
                                Sin stock
                            </button>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCardHorizontal;
