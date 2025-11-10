import React, { useEffect, useState } from "react";
import { fetchAllEvents, deleteEvent } from "../api/eventApi";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { user } = useAuth();

  // Fetch events on mount
  const loadEvents = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchAllEvents();
      setEvents(data);
      setFiltered(data);
    } catch (err) {
      console.error("Failed to load events", err);
      setError("Unable to load events. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    loadEvents();
  }, [user]);

  // Filter by date range
  const handleFilter = () => {
    if (!startDate || !endDate) {
      setFiltered(events);
      return;
    }
    const start = new Date(startDate);
    const end = new Date(endDate);

    const filteredData = events.filter((e) => {
      const eventStart = new Date(e.start);
      const eventEnd = new Date(e.end);
      return eventStart >= start && eventEnd <= end;
    });
    setFiltered(filteredData);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await deleteEvent(id);
      await loadEvents();
    } catch (err) {
      console.error("Delete failed", err);
      setError("Failed to delete event");
    }
  };

  const handleAddEvent = () => navigate("/events/add-event");
  const handleEdit = (id) => navigate(`/events/edit/${id}`);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">Events</h1>
          <button
            onClick={handleAddEvent}
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            Add Event
          </button>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-lg font-medium mb-4">Filter by Date Range</h2>
          <div className="flex flex-wrap gap-4 items-center">
            <div>
              <label className="block text-sm font-medium mb-1">Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="border p-2 rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="border p-2 rounded"
              />
            </div>
            <button
              onClick={handleFilter}
              className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-gray-900"
            >
              Apply
            </button>
          </div>
        </div>

        {error && <div className="mb-4 text-red-600">{error}</div>}

        {loading ? (
          <p>Loading events...</p>
        ) : filtered.length === 0 ? (
          <p>No events found for the selected range.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((event) => (
              <div
                key={event.id}
                className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-lg font-semibold mb-2">{event.title}</h3>
                <p className="text-sm text-gray-600">
                  <strong>Start:</strong> {new Date(event.start).toLocaleString()}
                </p>
                <p className="text-sm text-gray-600 mb-3">
                  <strong>End:</strong> {new Date(event.end).toLocaleString()}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(event.id)}
                    className="px-3 py-1 bg-blue-600 text-white text-sm rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(event.id)}
                    className="px-3 py-1 bg-red-600 text-white text-sm rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
