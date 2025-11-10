import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  // Hide heading only on dashboard page
  const hideHeading = location.pathname === "/dashboard";

  return (
    <nav className="bg-white shadow-md fixed w-full z-10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Show heading only when not on dashboard */}
        {!hideHeading && (
          <h1 className="text-2xl font-bold text-blue-600">
            Co-Organizer
          </h1>
        )}

        {/* Right-side nav links */}
        <div className="flex items-center space-x-6 ml-auto">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/about" className="hover:text-blue-600">About</Link>
          <Link to="/features" className="hover:text-blue-600">Features</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
          <Link to="/dashboard" className="hover:text-blue-600">Dashboard</Link>

          {user ? (
            <>
              <span className="font-medium text-gray-700">Hi, {user.name}</span>
              <button
                onClick={logout}
                className="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
