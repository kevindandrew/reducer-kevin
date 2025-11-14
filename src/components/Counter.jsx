import React from "react";
import { useReducer } from "react";
// PIEZA 1: VALOR INICIAL
const estadoInicial = { contador: 0 };
//PIEZA 2:EL REDUCER O LA FUNCION Q MANEJA LA LOGICA
function reducer(estado, accion) {
  //swich para ver q accion y modificacion al estado se llevara a cabo
  switch (accion.type) {
    case "incrementar":
      //devolviendo el nuevo estado
      return { contador: estado.contador + 1 };
    case "decrementar":
      //devolviendo el nuevo estado
      return { contador: estado.contador - 1 };
    case "resetear":
      //devolviendo el nuevo estado
      return { contador: 0 };
    default:
      return estado;
  }
}
//PIEZA 3: EL COMPONENTE EN CUESTION
export default function Counter() {
  /* 
        AQUI ES DONDE CONECTAREMOS TODO
        AQUI PASAMOS LA FUNCION EL CEREBRO : EL REDUCER
        AQUI LE PASAMOS EL ESTADO INICIAL 
        NOS VA A DEVOLVER :
        EL ESTADO: EL VALOR ACTUAL
        DISPATCH LA FUNCION Q MODIFICA ELE STADO
    */
  const [estado, dispatch] = useReducer(reducer, estadoInicial);
  return (
    <div className="h-screen flex items-center justify-center flex-col gap-4">
      <h2>contador:{estado.contador}</h2>
      <div className="flex gap-4">
        <button
          onClick={() => {
            dispatch({ type: "incrementar" });
          }}
          className="bg-gray-400 p-2"
        >
          +
        </button>
        <button
          onClick={() => {
            dispatch({ type: "decrementar" });
          }}
          className="bg-gray-400 p-2"
        >
          -
        </button>
        <button
          onClick={() => {
            dispatch({ type: "resetear" });
          }}
          className="bg-gray-400 p-2"
        >
          reset
        </button>
      </div>
    </div>
  );
}
