import "./index.css";
import "./assets/react.svg";
import { HeaderTarea } from "./components/HeaderTarea";
import { Estadistica } from "./components/Estadistica";
import { useState } from "react";

function App() {
  const [tarea, setTarea] = useState({
    titulo: "",
    complete: false,
    prioridad: "",
    categoria: "",
    descripcion: "",
  });
  const agregarTarea = () => {
    if (
      tarea.titulo.trim() === "" ||
      tarea.descripcion.trim() === "" ||
      tarea.categoria.trim() === ""
    ) {
      alert("por favor rellena todos los campos");
      return;
    }
  };

  const tareas = [
    {
      id: 1,
      titulo: "Primer tareas",
      complete: true,
      prioridad: "alta",
      categoria: "soporte",
    },
    {
      id: 2,
      titulo: "Primer tareas",
      complete: true,
      prioridad: "alta",
      categoria: "soporte",
    },
    {
      id: 3,
      titulo: "Primer tareas",
      complete: false,
      prioridad: "alta",
      categoria: "soporte",
    },
    {
      id: 4,
      titulo: "Primer tareas",
      complete: true,
      prioridad: "alta",
      categoria: "soporte",
    },
  ];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-4x1 mx-auto">
          <HeaderTarea></HeaderTarea>
          <Estadistica list={tareas}></Estadistica>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-9">
            <div className="bg-white rounded-xl p-6">
              <h2 className="font-bold text-2xl text-zinc-600 mb-4">
                ➕ agregar nueva tarea
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">
                    Titulo
                  </label>
                  <input
                    type="text"
                    value={tarea.titulo}
                    onChange={(e) =>
                      setTarea({
                        ...tarea,
                        titulo: e.target.value,
                      })
                    }
                    className="w-full px-4 py-4 border-gray-50 rounded-lg focus:ring-2
                    focus:ring-blue-500 focus:border-transparent"
                    placeholder="Crear tarea"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">
                    Categoria
                  </label>
                  <input
                    type="text"
                    value={tarea.categoria}
                    onChange={(e) => {
                      setTarea({
                        ...tarea,
                        categoria: e.target.value,
                      });
                    }}
                    className="w-full px-4 py-4 border-gray-50 rounded-lg focus:ring-2
                    focus:ring-blue-500 focus:border-transparent"
                    placeholder="Bug, soporte, reporte"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">
                    Descripcion
                  </label>
                  <textarea
                    type="text"
                    value={tarea.descripcion}
                    onChange={(e) => {
                      setTarea({
                        ...tarea,
                        descripcion: e.target.value,
                      });
                    }}
                    className="w-full px-4 py-4 border-gray-50 rounded-lg focus:ring-2
                    focus:ring-blue-500 focus:border-transparent"
                    placeholder="Descripcion"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-2">
                    Prioridad
                  </label>
                  <select
                    className="w-full px-4 py-4 border-gray-50 rounded-lg focus:ring-2
                    focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="baja">baja</option>
                    <option value="media">media</option>
                    <option value="alta">alta</option>
                    <option value="urgente">urgente</option>
                  </select>

                  <button
                    onClick={agregarTarea}
                    className="w-full bg-gradient-to-br from-blue-500 to-purple-500 text-white font-bold py-6 px-6 rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover"
                  >
                    Agregar tarea
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6">
              <h2>dos</h2>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
