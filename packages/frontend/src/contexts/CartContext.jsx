// javascript
import { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [carrito, setCarrito] = useState(new Map());

    const agregarProducto = (producto, cantidad = 1) => {
        const id = producto.id;
        setCarrito(prev => {
            const next = new Map(prev);
            const existing = next.get(id);
            if (existing) {
                next.set(id, { producto: existing.producto, cantidad: existing.cantidad + cantidad });
            } else {
                next.set(id, { producto, cantidad });
            }
            return next;
        });
    };

    const disminuirCantidad = (id, cantidad = 1) => {
        setCarrito(prev => {
            const next = new Map(prev);
            const existing = next.get(id);
            if (!existing) return next;
            const nueva = existing.cantidad - cantidad;
            if (nueva > 0) next.set(id, { producto: existing.producto, cantidad: nueva });
            else next.delete(id);
            return next;
        });
    };

    const eliminarProducto = (id) => {
        setCarrito(prev => {
            const next = new Map(prev);
            next.delete(id);
            return next;
        });
    };

    const vaciarCarrito = () => setCarrito(new Map());

    const obtenerCantidad = (id) => {
        const item = carrito.get(id);
        return item ? item.cantidad : 0;
    };

    return (
        <CartContext.Provider value={{
            carrito,
            agregarProducto,
            disminuirCantidad,
            eliminarProducto,
            vaciarCarrito,
            obtenerCantidad
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}
