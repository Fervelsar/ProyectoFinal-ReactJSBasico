import { useNavigate } from "react-router-dom";
const CardProducto = ({ producto }) => {
  const navigate = useNavigate();

  return (
    <div className="border border-gray-300 bg-white p-4 rounded-md">
      <p className="text-sm text-gray-600">{producto.category}</p>
      <h3 className="text-lg font-bold text-black">{producto.title}</h3>
      <p className="mt-2 text-sm text-gray-600">{producto.description}</p>
      <p className="mt-2 font-bold text-black">S/ {producto.price}</p>
      <button
        onClick={() => navigate(`/productos/${producto.id}`)}
        className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-white"
      >
        Ver detalle
      </button>
    </div>
  );
};

export default CardProducto;
