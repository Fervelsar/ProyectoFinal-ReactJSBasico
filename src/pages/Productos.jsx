import { useEffect, useState } from "react";
import CardProducto from "../components/CardProducto";
import MensajeError from "../components/MensajeError";

const Productos = ({ productos, error, loading }) => {
  const [texto, setTexto] = useState("");
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      console.log("Escribiendo:", texto);
      setBusqueda(texto);
    }, 500);

    return () => {
      clearTimeout(timeout);
    };
  }, [texto]);

  const productosFiltrados = productos.filter((item) =>
    item.title.toLowerCase().includes(busqueda.toLowerCase()),
  );

  if (loading) {
    return <p>Cargando...</p>;
  }

  if (error) {
    return <MensajeError mensaje={error} />;
  }

  return (
    <div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Buscar producto
        </label>
        <input
          type="text"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escribe el nombre del producto"
          className="mb-2 w-full rounded-lg border border-slate-300 px-4 py-2"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {productosFiltrados.map((producto) => (
          <CardProducto key={producto.id} producto={producto} />
        ))}
      </div>
    </div>
  );
};

export default Productos;
