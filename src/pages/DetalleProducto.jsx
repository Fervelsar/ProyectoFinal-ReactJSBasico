import { useNavigate, useParams } from "react-router-dom";

const DetalleProducto = ({ productos, loading }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const producto = productos.find((item) => String(item.id) === id);

  if (loading) {
    return <p>Cargando...</p>;
  }

  return (
    <div className="rounded-2xl bg-white p-8 shadow">
      <p className="text-sm font-semibold uppercase text-slate-500">
        {producto.category}
      </p>
      <h2 className="mt-2 text-3xl font-bold text-slate-900">
        {producto.title}
      </h2>
      <p className="mt-4 text-slate-600">{producto.description}</p>
      <p className="mt-4 text-2xl font-bold text-slate-900">
        S/ {producto.price}
      </p>

      <div className="mt-6 flex gap-3">
        <button
          onClick={() => navigate("/productos")}
          className="rounded-lg bg-slate-200 px-4 py-2 text-slate-800"
        >
          Volver
        </button>
      </div>
    </div>
  );
};

export default DetalleProducto;
