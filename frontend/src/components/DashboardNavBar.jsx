import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function DashboardNavbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-20">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        
        {/* Left: Brand */}
        <h1 className="text-2xl font-bold text-blue-600">Co-Organizer</h1>

        {/* Right: Links and User Info */}
        <div className="flex items-center space-x-6 text-gray-700 font-medium ml-auto">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>
          <Link to="/features" className="hover:text-blue-600">Features</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>

          {user && (
            <span className="text-gray-700 font-semibold">Hi, {user.name}</span>
          )}

          <button
            onClick={logout}
            className="px-4 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
