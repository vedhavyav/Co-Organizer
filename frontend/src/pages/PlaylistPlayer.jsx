import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function PlaylistPlayer() {
  const { playlistId } = useParams();
  const [playlist, setPlaylist] = useState(null);

  useEffect(() => {
    fetchPlaylist();
  }, []);

  const fetchPlaylist = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/playlists/${playlistId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setPlaylist(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const updateProgress = async (progress) => {
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/playlists/${playlistId}/progress`,
        { progress },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      setPlaylist({ ...playlist, progress });
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  if (!playlist) return <p>Loading...</p>;

  // Extract playlist ID from YouTube link
  const ytPlaylistId = playlist.youtube_link.split("list=")[1];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-semibold mb-4">{playlist.title}</h1>
      <iframe
        width="100%"
        height="480"
        src={`https://www.youtube.com/embed/videoseries?list=${ytPlaylistId}`}
        title={playlist.title}
        frameBorder="0"
        allowFullScreen
        onLoad={() => updateProgress(0)}
      ></iframe>
      <p>Progress: {playlist.progress}%</p>
    </div>
  );
}
