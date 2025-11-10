import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddPlaylist() {
  const [title, setTitle] = useState("");
  const [youtubeLink, setYoutubeLink] = useState("");
  const navigate = useNavigate();

  const savePlaylist = async () => {
    if (!youtubeLink.trim()) return alert("YouTube link is required!");
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/playlists`,
        { title, youtubeLink },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      navigate("/learning-progress");
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  return (
    <div className="p-8 max-w-lg mx-auto">
      <h1 className="text-3xl font-semibold mb-4">Add Playlist</h1>
      <input
        type="text"
        placeholder="Title (optional)"
        value={title}
        onChange={e => setTitle(e.target.value)}
        className="w-full p-3 border rounded mb-4"
      />
      <input
        type="text"
        placeholder="YouTube Link"
        value={youtubeLink}
        onChange={e => setYoutubeLink(e.target.value)}
        className="w-full p-3 border rounded mb-4"
      />
      <button onClick={savePlaylist} className="px-6 py-2 bg-blue-600 text-white rounded">
        Save Playlist
      </button>
    </div>
  );
}
