import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Menu from "./components/Menu";
import Inicio from "./pages/Inicio";
import Productos from "./pages/Productos";
import NuevoProducto from "./pages/NuevoProducto";
import axios from "axios";
import NotFound from "./pages/NotFound";
import DetalleProducto from "./pages/DetalleProducto";

function App() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const respuesta = await axios.get("https://fakestoreapi.com/products");
        console.log(`Productos`, respuesta.data);
        setProductos(respuesta.data);
        setError("");
      } catch (error) {
        setError("Error de conexión. Intente nuevamente más tarde...");
      } finally {
        setLoading(false);
      }
    };

    obtenerProductos();
  }, []);

  const crearProducto = async (data) => {
    const nuevoProducto = {
      id: Date.now(),
      title: data.title,
      price: data.price,
      category: data.category,
      description: data.description,
    };

    try {
      await axios.post("https://fakestoreapi.com/products", nuevoProducto);
    } catch (error) {
      console.log("La API no guardó realmente");
    }

    setProductos((lista) => [nuevoProducto, ...lista]);
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-100 p-6">
        <div className="mx-auto max-w-6xl">
          <Menu />

          <Routes>
            <Route
              path="/"
              element={
                <Inicio productos={productos} error={error} loading={loading} />
              }
            />
            <Route
              path="/productos"
              element={
                <Productos
                  productos={productos}
                  error={error}
                  loading={loading}
                />
              }
            />
            <Route
              path="/productos/:id"
              element={
                <DetalleProducto productos={productos} loading={loading} />
              }
            />
            <Route
              path="/nuevo"
              element={<NuevoProducto onCrearProducto={crearProducto} />}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
