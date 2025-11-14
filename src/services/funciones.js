export default function reducer(estado, accion) {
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
