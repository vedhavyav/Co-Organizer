import db from "../db.js";

// Add new playlist
export const addPlaylist = async (req, res) => {
  try {
    const { title, youtubeLink } = req.body;
    if (!youtubeLink) return res.status(400).json({ message: "YouTube link required" });

    const [result] = await db.query(
      "INSERT INTO playlists (user_id, title, youtube_link) VALUES (?, ?, ?)",
      [req.user.id, title || "Untitled Playlist", youtubeLink]
    );
    res.status(201).json({ id: result.insertId, title, youtubeLink });
  } catch (err) {
    console.error("Add Playlist Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all playlists for a user
export const getPlaylists = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM playlists WHERE user_id = ?", [req.user.id]);
    res.json(rows);
  } catch (err) {
    console.error("Get Playlists Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get single playlist by id
export const getPlaylistById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query("SELECT * FROM playlists WHERE id = ? AND user_id = ?", [id, req.user.id]);
    if (rows.length === 0) return res.status(404).json({ message: "Playlist not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error("Get Playlist Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update progress
export const updateProgress = async (req, res) => {
  try {
    const { id } = req.params;
    const { progress } = req.body; // 0-100
    await db.query("UPDATE playlists SET progress = ? WHERE id = ? AND user_id = ?", [progress, id, req.user.id]);
    res.json({ message: "Progress updated", progress });
  } catch (err) {
    console.error("Update Progress Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
