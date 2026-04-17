import { NavLink } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="rounded-2xl bg-white p-8 shadow">
      <h2 className="text-2xl font-bold text-slate-900">
        Página no encontrada
      </h2>
      <NavLink
        to={"/"}
        className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-white transition hover:bg-slate-700"
      >
        Ir al inicio
      </NavLink>
    </div>
  );
};

export default NotFound;
