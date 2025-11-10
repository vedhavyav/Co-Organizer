import React, { useEffect, useState } from "react";
import { createEvent, updateEvent, fetchEventById } from "../api/eventApi";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function AddEventPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const query = useQuery();
  const startQuery = query.get("start");
  const endQuery = query.get("end");
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [start, setStart] = useState(startQuery || "");
  const [end, setEnd] = useState(endQuery || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Redirect if not authenticated
  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  // Load event details if editing
  useEffect(() => {
    const loadEvent = async () => {
      if (!id) return;
      try {
        const event = await fetchEventById(id);
        if (!event) {
          setError("Event not found");
          return;
        }
        setTitle(event.title || "");
        setStart(toInputFormat(event.start));
        setEnd(toInputFormat(event.end));
      } catch (err) {
        console.error("Error loading event:", err);
        setError("Failed to load event details");
      }
    };
    loadEvent();
  }, [id]);

  // Convert UTC ISO → local datetime-local input
  const toInputFormat = (isoString) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16);
  };

  // Convert local datetime-local → ISO UTC for backend
  const toBackendISO = (localString) => {
    if (!localString) return null;
    return new Date(localString).toISOString();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title || !start || !end) {
      setError("Title, start, and end fields are required.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        title,
        start: toBackendISO(start),
        end: toBackendISO(end),
      };

      if (id) {
        await updateEvent(id, payload);
      } else {
        await createEvent(payload);
      }

      navigate("/events");
    } catch (err) {
      console.error("Event save failed:", err);
      setError("Failed to save event. Please check your connection or login.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto p-32 self-center">
        <div className="bg-white rounded-lg shadow p-6">
          <h1 className="text-xl font-semibold mb-4">
            {id ? "Edit Event" : "Add Event"}
          </h1>

          {error && <div className="mb-3 text-red-600">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border p-2 rounded"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Start</label>
              <input
                type="datetime-local"
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="w-full border p-2 rounded"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">End</label>
              <input
                type="datetime-local"
                value={end}
                onChange={(e) => setEnd(e.target.value)}
                className="w-full border p-2 rounded"
                required
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                {loading ? "Saving..." : id ? "Update" : "Create"}
              </button>
              <button
                type="button"
                className="px-4 py-2 border rounded"
                onClick={() => navigate("/events")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
