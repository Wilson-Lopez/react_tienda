import { useEffect, useState } from "react";

function Entities() {
  const [entities, setEntities] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setEntities(data));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6 text-indigo-700">
          📦 Lista de Productos
        </h1>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 text-sm text-gray-800 rounded-lg">
            <thead className="bg-indigo-100">
              <tr>
                <th className="p-3 border-b">Nombre</th>
                <th className="p-3 border-b">Categoría</th>
                <th className="p-3 border-b">Rating</th>
              </tr>
            </thead>
            <tbody>
              {entities.map((e) => (
                <tr
                  key={e.id}
                  className="hover:bg-indigo-50 transition text-center"
                >
                  <td className="p-3 border-b">{e.title}</td>
                  <td className="p-3 border-b capitalize">{e.category}</td>
                  <td className="p-3 border-b text-yellow-600 font-semibold">
                    ⭐ {e.rating.rate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Entities;
