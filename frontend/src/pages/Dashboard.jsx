import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Calendar,
  CheckSquare,
  CalendarDays,
  Star,
  BookOpen,
  Menu,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import DashboardNavbar from "../components/DashboardNavBar";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const urlParams = new URLSearchParams(window.location.search);
  const token = urlParams.get("token");

  if (token) {
    localStorage.setItem("token", token);
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Navbar */}
      <DashboardNavbar />

      {/* Mobile Sidebar Toggle */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="md:hidden fixed top-4 left-4 z-30 bg-indigo-600 text-white p-2 rounded-lg shadow"
      >
        <Menu />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-16 left-0 w-64  
        bg-gradient-to-b from-blue-600 via-indigo-700 to-indigo-900 
        text-white p-6 shadow-lg z-20
        flex flex-col justify-between
        transform transition-transform duration-300
        ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div>
          <h2 className="text-2xl font-bold mb-6">Co-Organizer</h2>
          <nav className="space-y-4">
            <Link
              to="/tasks"
              className="block hover:bg-indigo-600 p-2 rounded-md transition"
            >
              Tasks
            </Link>
            <Link
              to="/events"
              className="block hover:bg-indigo-600 p-2 rounded-md transition"
            >
              Events
            </Link>
            <Link
              to="/calendar"
              className="block hover:bg-indigo-600 p-2 rounded-md transition"
            >
              Calendar
            </Link>
            <Link
              to="/progress"
              className="block hover:bg-indigo-600 p-2 rounded-md transition"
            >
              Playlist Progress
            </Link>
            <Link
              to="/settings"
              className="block hover:bg-indigo-600 p-2 rounded-md transition"
            >
              Settings
            </Link>
          </nav>
        </div>

        <div className="mt-6 text-sm text-gray-300">© 2025 Co-Organizer</div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col mt-16 overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-indigo-600">Dashboard</h2>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700">
            + Add Task
          </button>
        </div>

        {/* Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <div className="flex items-center space-x-3 mb-2">
              <CheckSquare className="text-indigo-600" />
              <h3 className="font-bold text-lg">Tasks</h3>
            </div>
            <p className="text-gray-600">You have tasks pending today.</p>
            <Link
              to="/tasks"
              className="mt-4 inline-block text-indigo-700 hover:underline"
            >
              View Tasks →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <div className="flex items-center space-x-3 mb-2">
              <CalendarDays className="text-green-600" />
              <h3 className="font-bold text-lg">Events</h3>
            </div>
            <p className="text-gray-600">2 upcoming events this week.</p>
            <Link
              to="/events"
              className="mt-4 inline-block text-green-700 hover:underline"
            >
              View Events →
            </Link>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
            <div className="flex items-center space-x-3 mb-2">
              <Calendar className="text-pink-600" />
              <h3 className="font-bold text-lg">Calendar</h3>
            </div>
            <p className="text-gray-600">Stay updated with your schedule.</p>
            <Link
              to="/calendar"
              className="mt-4 inline-block text-pink-700 hover:underline"
            >
              Open Calendar →
            </Link>
          </div>
        </div>

        {/* Extra Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-6 rounded-xl shadow-md">
            <h3 className="font-bold text-xl mb-2 flex items-center">
              <Star className="mr-2" /> Productivity Tip
            </h3>
            <p>
              “Plan tomorrow today. Write down your top 3 goals before bed.”
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-xl shadow-md">
            <h3 className="font-bold text-xl mb-2 flex items-center">
              <BookOpen className="mr-2" /> YouTube Learning Progress
            </h3>
            <p>Track your course playlist progress here.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
