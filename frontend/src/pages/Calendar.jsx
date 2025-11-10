// src/pages/Calendar.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { useNavigate } from "react-router-dom";
import {
  fetchAllEvents,
  updateEventDates,
  deleteEvent,
} from "../api/eventApi";
import Navbar from "../components/Navbar";

function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6"
      >
        <button
          className="text-gray-500 hover:text-gray-800 float-right"
          onClick={onClose}
        >
          ✕
        </button>
        <div className="mt-2">{children}</div>
      </motion.div>
    </div>
  );
}

export default function CalendarPage() {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState("day"); // 'day' | 'month' | 'year'
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const navigate = useNavigate();

  const months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December",
  ];

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchAllEvents();
        setEvents(
          data.map((e) => ({
            id: e.id,
            title: e.title,
            start: e.start,
            end: e.end,
          }))
        );
      } catch (err) {
        console.error("Load events error", err);
      }
    })();
  }, []);

  const handleDateSelect = (info) => {
    const start = info.startStr;
    const end = info.endStr;
    navigate(`/events/add?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`);
  };

  const handleEventClick = (info) => {
    setSelectedEvent({
      id: info.event.id,
      title: info.event.title,
      start: info.event.startStr,
      end: info.event.endStr,
    });
    setModalOpen(true);
  };

  const handleEventDropOrResize = async (info) => {
    const { id, startStr, endStr } = info.event;
    try {
      await updateEventDates(id, { start: startStr, end: endStr });
      setEvents((prev) =>
        prev.map((ev) =>
          String(ev.id) === String(id) ? { ...ev, start: startStr, end: endStr } : ev
        )
      );
    } catch {
      await load();
    }
  };

  const handleDelete = async (id) => {
    await deleteEvent(id);
    setModalOpen(false);
    setSelectedEvent(null);
    const data = await fetchAllEvents();
    setEvents(data);
  };

  const handleEditNavigate = (id) => {
    setModalOpen(false);
    navigate(`/events/edit/${id}`);
  };

  const renderYearView = () => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-3 sm:grid-cols-4 gap-4 p-6"
    >
      {Array.from({ length: 12 }, (_, i) => selectedYear - 6 + i).map((year) => (
        <motion.div
          key={year}
          whileHover={{ scale: 1.05 }}
          onClick={() => {
            setSelectedYear(year);
            setViewMode("month");
          }}
          className="bg-white border rounded-xl p-6 text-center cursor-pointer shadow-sm hover:shadow-md hover:border-indigo-500"
        >
          <p className="font-semibold text-gray-800">{year}</p>
        </motion.div>
      ))}
    </motion.div>
  );

  const renderMonthView = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-6"
    >
      <button
        onClick={() => setViewMode("year")}
        className="text-gray-600 text-sm mb-4 hover:underline"
      >
        ← Back to Years
      </button>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
        {months.map((month, i) => (
          <motion.div
            key={month}
            whileHover={{ scale: 1.05 }}
            onClick={() => {
              setSelectedMonth(i);
              setViewMode("day");
            }}
            className="bg-white border rounded-xl p-6 text-center cursor-pointer shadow-sm hover:shadow-md hover:border-indigo-500"
          >
            <p className="font-medium text-gray-800">{month}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const renderDayView = () => (
    <FullCalendar
      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      editable
      selectable
      events={events}
      select={handleDateSelect}
      eventClick={handleEventClick}
      eventDrop={handleEventDropOrResize}
      eventResize={handleEventDropOrResize}
      height="auto"
      headerToolbar={{
        left: "prev,next today",
        center: "title",
        right: "dayGridMonth,timeGridWeek,timeGridDay",
      }}
      className="rounded-xl border border-gray-200"
    />
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-16 flex-1">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={() => setViewMode("month")}
              className="text-2xl font-semibold text-gray-800 hover:text-indigo-600 transition-colors"
            >
              {months[selectedMonth]} {selectedYear}
            </button>
            <button
              onClick={() => navigate("/events/add")}
              className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors"
            >
              + Add Event
            </button>
          </div>

          <AnimatePresence mode="wait">
            {viewMode === "year" && renderYearView()}
            {viewMode === "month" && renderMonthView()}
            {viewMode === "day" && renderDayView()}
          </AnimatePresence>
        </div>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        {selectedEvent && (
          <>
            <h2 className="text-lg font-semibold text-gray-800 mb-2">
              {selectedEvent.title}
            </h2>
            <p className="text-sm text-gray-600 mb-2">
              <strong>Start:</strong> {selectedEvent.start}
            </p>
            <p className="text-sm text-gray-600 mb-4">
              <strong>End:</strong> {selectedEvent.end}
            </p>

            <div className="flex gap-3">
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                onClick={() => handleEditNavigate(selectedEvent.id)}
              >
                Edit
              </button>
              <button
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                onClick={() => handleDelete(selectedEvent.id)}
              >
                Delete
              </button>
              <button
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
                onClick={() => setModalOpen(false)}
              >
                Close
              </button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
