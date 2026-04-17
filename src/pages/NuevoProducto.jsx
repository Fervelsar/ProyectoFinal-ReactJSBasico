import { useNavigate } from "react-router-dom";
import TituloPagina from "../components/TituloPagina";
import { useForm } from "react-hook-form";

const NuevoProducto = ({ onCrearProducto }) => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      title: "",
      price: "",
      category: "Periféricos",
      description: "",
      terms: false,
    },
  });

  const onSubmit = async (data) => {
    await onCrearProducto(data);
    reset();
    navigate("/productos");
  };

  return (
    <div className="grid gap-6">
      <div className="mx-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow">
        <TituloPagina titulo="Registrar producto" />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Nombre
          </label>
          <input
            type="text"
            {...register("title", {
              required: "El nombre es obligatorio",
              minLength: {
                value: 4,
                message: "Debe tener al menos 4 caracteres",
              },
            })}
            className="w-full rounded-lg border border-slate-300 px-4 py-2"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
          )}

          <label className="mb-2 block text-sm font-medium text-slate-700">
            Precio
          </label>
          <input
            type="number"
            {...register("price", {
              required: "El precio es obligatorio",
              min: {
                value: 1,
                message: "El precio debe ser mayor a 0",
              },
            })}
            className="w-full rounded-lg border border-slate-300 px-4 py-2"
          />
          {errors.price && (
            <p className="mt-1 text-sm text-red-600">{errors.price.message}</p>
          )}

          <label className="mb-2 block text-sm font-medium text-slate-700">
            Categoría
          </label>
          <select
            {...register("category", {
              required: "La categoría es obligatoria",
            })}
            className="w-full rounded-lg border border-slate-300 px-4 py-2"
          >
            <option value="Periféricos">Periféricos</option>
            <option value="Monitores">Monitores</option>
            <option value="Computadoras">Computadoras</option>
          </select>
          {errors.category && (
            <p className="mt-1 text-sm text-red-600">
              {errors.category.message}
            </p>
          )}

          <label className="mb-2 block text-sm font-medium text-slate-700">
            Descripción
          </label>
          <textarea
            rows="4"
            {...register("description", {
              required: "La descripción es obligatoria",
              minLength: {
                value: 10,
                message: "Escribe una descripción un poco más larga",
              },
            })}
            className="w-full rounded-lg border border-slate-300 px-4 py-2"
          ></textarea>
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">
              {errors.description.message}
            </p>
          )}
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              {...register("terms", {
                required: "Debes aceptar los términos",
              })}
            />
            Acepto los términos y condiciones
          </label>
          {errors.terms && (
            <p className="mt-1 text-sm text-red-600">{errors.terms.message}</p>
          )}

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-lg bg-slate-900 px-4 py-2 text-white"
            >
              {isSubmitting ? "Guardando..." : "Guardar producto"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/productos")}
              className="rounded-lg bg-slate-200 px-4 py-2 text-slate-800"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NuevoProducto;
