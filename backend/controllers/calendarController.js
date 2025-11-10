import db from "../db.js";
import jwt from "jsonwebtoken";

export const getAllEvents = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM events");
    const formatted = rows.map(r => ({
      id: r.id,
      title: r.title,
      start: r.start_time,
      end: r.end_time
    }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ message: "Error fetching events", error: err });
  }
};

export const addEvent = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Missing token" });

  const token = authHeader.split(" ")[1];
  try {
    jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }

  const { title, start, end } = req.body;
  try {
    await db.query("INSERT INTO events (title, start_time, end_time) VALUES (?, ?, ?)", [title, start, end]);
    res.status(201).json({ message: "Event added successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error adding event", error: err });
  }
};

export const updateEvent = async (req, res) => {
  const { id } = req.params;
  const { title, start, end } = req.body;
  try {
    await db.query("UPDATE events SET title = ?, start_time = ?, end_time = ? WHERE id = ?", [title, start, end, id]);
    res.json({ message: "Event updated successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error updating event", error: err });
  }
};

export const deleteEvent = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query("DELETE FROM events WHERE id = ?", [id]);
    res.json({ message: "Event deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting event", error: err });
  }
};
