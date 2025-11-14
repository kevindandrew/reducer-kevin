import React, { useContext } from "react";
import { CarritoContext } from "../context/CarritoContex";
export default function Navbar() {
  const { carrito } = useContext(CarritoContext);

  return (
    <nav>
      <h2>TU TIENDA AMIGA</h2>
      <p>Carrito: {carrito.length} productos</p>
    </nav>
  );
}
