import {useReducer, useEffect} from "react";
import { CartContext } from "./CartContext.jsx";

const cartReducer = (state, action) => {
    switch (action.type) {
        case "AGREGAR": {
            const existente = state.find(p => p.id === action.producto.id);
            if (existente) {
                const cantidadAgregar = action.cantidad ?? 1;
                return state.map(p =>
                    p.id === action.producto.id
                        ? { ...p, cantidad: p.cantidad + cantidadAgregar }
                        : p
                );
            } else {
                return [...state,{
                    ...action.producto,
                    cantidad: action.producto.cantidad ?? 1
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


    const total = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


    return (
        <CartContext.Provider value={{ carrito, total, agregarProducto, actualizarCantidad, eliminarProducto, vaciarCarrito }}>
            {children}
        </CartContext.Provider>
    );
}

