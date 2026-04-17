import TituloPagina from "../components/TituloPagina";
import TarjetaResumen from "../components/TarjetaResumen";
import MensajeError from "../components/MensajeError";
import CardProducto from "../components/CardProducto";

const Inicio = ({ productos, error, loading }) => {
  const productosMasCaros = [...productos]
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);

  if (loading) {
    return <p>Cargando...</p>;
  }
  return (
    <div>
      <TituloPagina titulo="PROYECTO DE TIENDA" />

      {error && <MensajeError mensaje={error} />}

      <div className="mb-8 mt-6 grid gap-4 md:grid-cols-3">
        <TarjetaResumen titulo="Total de productos" valor={productos.length} />
      </div>

      <div>
        <h2 className="mb-4 text-xl font-bold text-slate-900">
          Productos destacados
        </h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {productosMasCaros.map((producto) => (
            <CardProducto key={producto.id} producto={producto} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Inicio;
