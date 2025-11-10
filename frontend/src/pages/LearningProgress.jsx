import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function LearningProgress() {
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    fetchPlaylists();
  }, []);

  const fetchPlaylists = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/playlists`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setPlaylists(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-semibold mb-4">Your Playlists</h1>
      <Link to="/learning-progress/add" className="text-blue-600 underline mb-4 block">
        + Add New Playlist
      </Link>
      {playlists.length === 0 ? (
        <p>No playlists yet</p>
      ) : (
        <div className="space-y-4">
          {playlists.map(p => (
            <Link
              key={p.id}
              to={`/learning-progress/${p.id}`}
              className="block p-4 border rounded shadow hover:bg-gray-100"
            >
              <h2 className="font-semibold">{p.title}</h2>
              <p>Progress: {p.progress}%</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
