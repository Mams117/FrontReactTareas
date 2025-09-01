import React from "react";

export const Estadistica = ({ list }) => {
  const total = list.length;
  const completas = list.filter((tarea) => tarea.complete).length;
  const progreso = total > 0 ? (completas / total) * 100 : 0;
  return (
    <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-xl shadow-lg m-2">
      <h3 className="text-x1 font-bold mb-3">Estadisticas de progreso</h3>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl">{total}</div>
          <div className=" text-sm font-bold opacity-90">total</div>
        </div>
        <div className="text-center">
          <div className="text-2xl">{completas}</div>
          <div className="text-sm font-bold opacity-90">Completas</div>
        </div>
        <div className="text-center">
          <div className="text-2xl">{progreso}%</div>
          <div className="text-sm font-bold opacity-90">progreso</div>
        </div>
      </div>
      <div className="mt-4 bg-white bg-opacity-20 rounded-full h-3">
        <div
          className="bg-yellow-400 h-3 rounded-full transition-all duration-500"
          style={{ width: `${progreso}%` }}
        ></div>
      </div>
    </div>
  );
};
