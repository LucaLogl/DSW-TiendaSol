import {useReducer, useEffect} from "react";
import { CartContext } from "./CartContext.jsx";

const cartReducer = (state, action) => {
    switch (action.type) {
        case "AGREGAR": {
            const id = action.producto?.id ?? action.id;
            const existente = state.find(p => p.id === id);
            const cantidadAgregar = action.cantidad ?? action.producto?.cantidad ?? 1;

            if (existente) {
                return state.map(p =>
                    p.id === id ? { ...p, cantidad: (p.cantidad ?? 0) + cantidadAgregar } : p
                );
            } else {
                return [
                    ...state,
                    {
                        ...action.producto,
                        cantidad: cantidadAgregar
                    }
                ];
            }
        }

        case "ACTUALIZAR":
            return state.map(p =>
                p.id === action.id ? { ...p, cantidad: action.cantidad } : p
            );

        case "ELIMINAR":
            return state.filter(p => p.id !== action.id);

        case "VACIAR":
            return [];

        default:
            return state;
    }
};


const init = () => {
  try {
    const data = localStorage.getItem("carrito");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error al leer carrito:", error);
    return [];
  }
};


export function CartProvider({ children }) {
    const [carrito, dispatch] = useReducer(cartReducer, [], init);
    

    useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    }, [carrito]);


    const agregarProducto = (producto, cantidad) =>
        dispatch({ type: "AGREGAR", producto, cantidad });

    const actualizarCantidad = (id, cantidad) =>
        dispatch({ type: "ACTUALIZAR", id, cantidad });

    const eliminarProducto = (id) =>
        dispatch({ type: "ELIMINAR", id });

    const vaciarCarrito = () => dispatch({ type: "VACIAR" });

    const checkVendedor = (idVendedor) => {
        if (carrito.length === 0) return true;
        return carrito[0].vendedor.id === idVendedor;
    }


    const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


    return (
        <CartContext.Provider value={{ carrito, total, agregarProducto, actualizarCantidad, eliminarProducto, vaciarCarrito, checkVendedor }}>
            {children}
        </CartContext.Provider>
    );
}

