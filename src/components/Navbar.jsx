import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 shadow-md p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-white text-xl font-bold">🛍️ KeStore</h1>
        <div className="flex gap-6">
          <Link to="/" className="text-white hover:text-yellow-300 font-semibold transition">Inicio</Link>
          <Link to="/entities" className="text-white hover:text-yellow-300 font-semibold transition">Productos</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
