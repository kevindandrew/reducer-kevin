import { createContext, useEffect, useReducer } from "react";
export const CarritoContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case "agregar":
      return [...state, action.producto];
    case "eliminar":
      return state.filter((pro) => pro.id !== action.id);
    case "vaciar":
      return [];
    default:
      break;
  }
}

export function CarritoProvider({ children }) {
  const [carritoestado, dispatch] = useReducer(reducer, [], () => {
    const guardado = localStorage.getItem("carrito");
    return guardado ? JSON.parse(guardado) : [];
  });

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carritoestado));
  }, [carritoestado]);

  return (
    <CarritoContext.Provider value={{ carrito: carritoestado, dispatch }}>
      {children}
    </CarritoContext.Provider>
  );
}
