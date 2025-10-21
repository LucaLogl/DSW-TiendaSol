import CantidadSelector from "../../components/CantidadSelector/CantidadSelector";
import CarritoPage from "../../features/carrito/Carrito.jsx";

const ItemCarrito = ({ producto, cantidad, onCantidadChange, onEliminar }) => {
    const handleIncrementar = () => {
        onCantidadChange(producto.id, cantidad + 1);
    };

    const handleDecrementar = () => {
        if (cantidad > 1) {
            onCantidadChange(producto.id, cantidad - 1);
        }
    };

    const precioTotal = producto.precio * cantidad;

    return (
        <div className="item-carrito">
            <div className="item-imagen">
                <img src={producto.imagenes[0]} alt={producto.nombre} />
            </div>

            <div className="item-info">
                <h3 className="item-nombre">{producto.nombre}</h3>
                <div className="item-cantidad-label">Cantidad:</div>
                <CantidadSelector
                    cantidad={cantidad}
                    onIncrementar={handleIncrementar}
                    onDecrementar={handleDecrementar}
                />
            </div>

            <div className="item-derecha">
                <div className="item-precio">${precioTotal}</div>
                <button
                    className="item-eliminar"
                    onClick={() => onEliminar(producto.id)}
                    aria-label="Eliminar producto"
                >
                    <X size={20} />
                </button>
            </div>
        </div>
    );
};

export default ItemCarrito;