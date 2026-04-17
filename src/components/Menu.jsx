import { NavLink } from "react-router-dom";

const Menu = () => {
  const estiloActivo = ({ isActive }) => {
    return isActive
      ? "rounded-md bg-blue-500 px-3 py-2 text-white"
      : "rounded-md bg-gray-200 px-3 py-2 text-black";
  };

  return (
    <nav className="mb-4 flex gap-2 bg-white p-3 border border-gray-300">
      <NavLink to="/" className={estiloActivo}>
        Inicio
      </NavLink>

      <NavLink to="/productos" className={estiloActivo}>
        Productos
      </NavLink>

      <NavLink to="/nuevo" className={estiloActivo}>
        Agregar
      </NavLink>
    </nav>
  );
};

export default Menu;
