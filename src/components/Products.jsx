import React, { useContext } from "react";
import { CarritoContext } from "../context/CarritoContex";
export default function Products() {
  const { dispatch } = useContext(CarritoContext);
  const productosTienda = [
    { id: 1, nombre: "harina", precio: 5 },
    { id: 2, nombre: "azucar", precio: 3 },
    { id: 3, nombre: "sal", precio: 2 },
  ];
  return (
    <div className="grid grid-cols-3 gap-4">
      {productosTienda.map((prod) => (
        <div
          key={prod.id}
          className="flex flex-col gap-4 items-center justify-center border border-red-600"
        >
          <h3>{prod.nombre}</h3>
          <p>precio:{prod.precio}</p>
          <button
            onClick={() => {
              dispatch({ type: "agregar", producto: prod });
            }}
          >
            agregar al carrito
          </button>
          <button
            onClick={() => {
              dispatch({ type: "eliminar", id: prod.id });
            }}
          >
            eliminar del carrito
          </button>
          <button
            onClick={() => {
              dispatch({ type: "vaciar" });
            }}
          >
            vaciar el carrito
          </button>
        </div>
      ))}
    </div>
  );
}
