import React from "react";
import { CarritoProvider } from "./context/CarritoContex";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
export default function App() {
  return (
    <CarritoProvider>
      <Navbar />
      <Home />
    </CarritoProvider>
  );
}
