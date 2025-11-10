import axios from "axios";

// Base URL → your backend server, NOT Vite (5173)
axios.defaults.withCredentials = true;
axios.defaults.baseURL = "http://localhost:3001"; // change if your backend runs elsewhere

// Fetch all events
export const fetchAllEvents = async () => {
  const response = await axios.get("/events");
  return response.data;
};

// Fetch single event by ID
export const fetchEventById = async (id) => {
  const response = await axios.get(`/events/${id}`);
  return response.data;
};

// Create new event
export const createEvent = async (eventData) => {
  const response = await axios.post("/events", eventData);
  return response.data;
};

// Update existing event
export const updateEvent = async (id, eventData) => {
  const response = await axios.put(`/events/${id}`, eventData);
  return response.data;
};

// Update only start/end dates (for drag & drop in calendar)
export const updateEventDates = async (id, data) => {
  const response = await axios.patch(`/events/${id}`, data);
  return response.data;
};

// Delete an event
export const deleteEvent = async (id) => {
  const response = await axios.delete(`/events/${id}`);
  return response.data;
};
