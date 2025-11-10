import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { useAuth } from "../context/AuthContext";
import axiosInstance from "../api/axios";

export default function Tasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState({ title: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    if (user) fetchTasks();
    // eslint-disable-next-line
  }, [user]);

  const fetchTasks = async () => {
    try {
      const res = await axiosInstance.get("/");
      setTasks(res.data);
    } catch (err) {
      console.error("Fetch Tasks Error:", err.response?.data || err.message);
    }
  };

  const addTask = async () => {
    if (!taskInput.title.trim()) return;
    try {
      const res = await axiosInstance.post("/create", taskInput);
      setTasks([...tasks, res.data]);
      setTaskInput({ title: "" });
    } catch (err) {
      console.error("Add Task Error:", err.response?.data || err.message);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axiosInstance.delete(`/delete/${id}`);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Delete Task Error:", err.response?.data || err.message);
    }
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setTaskInput({ title: task.title });
  };

  const updateTask = async () => {
    try {
      const res = await axiosInstance.put(`/update/${editingId}`, taskInput);
      setTasks(tasks.map((t) => (t.id === editingId ? res.data : t)));
      setEditingId(null);
      setTaskInput({ title: "" });
    } catch (err) {
      console.error("Update Task Error:", err.response?.data || err.message);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1 flex flex-col items-center pt-28 px-3">
        <div className="w-full max-w-xl bg-[#E6E1F5] shadow-xl rounded-3xl border border-[#d2c7f0] p-10 transition-all mt-10">
          <h1 className="text-4xl font-extrabold text-center mb-10 text-black tracking-tight">
            Task Manager
          </h1>

          {/* Input */}
          <div className="flex gap-2 mb-10">
            <input
              type="text"
              value={taskInput.title}
              onChange={(e) => setTaskInput({ title: e.target.value })}
              placeholder="Add a new task..."
              className="flex-1 px-5 py-3 text-lg rounded-2xl border-2 border-indigo-300 focus:outline-none focus:border-indigo-500 transition placeholder:text-gray-500 bg-white shadow-inner"
            />
            {editingId ? (
              <button
                onClick={updateTask}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl shadow-md font-semibold transition"
              >
                Update
              </button>
            ) : (
              <button
                onClick={addTask}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl shadow-md font-semibold transition"
              >
                Add
              </button>
            )}
          </div>

          {/* Task List */}
          <div className="space-y-4">
            {tasks.length === 0 ? (
              <div className="flex flex-col items-center gap-2">
                <span className="text-6xl text-indigo-300">☁️</span>
                <p className="text-lg text-gray-600 text-center font-medium">
                  No tasks yet. Start by adding one.
                </p>
              </div>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex justify-between items-center group bg-white hover:bg-gray-50 rounded-2xl border border-indigo-100 py-3 px-5 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-indigo-400 text-white text-lg font-bold shadow-inner border-2 border-white">
                      {task.title?.[0]?.toUpperCase() || "?"}
                    </div>
                    <span className="text-lg font-medium text-black break-words tracking-tight">
                      {task.title}
                    </span>
                  </div>
                  <div className="flex gap-2 ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => startEditing(task)}
                      className="text-yellow-500 hover:text-yellow-400 p-2 rounded-lg transition"
                      aria-label="Edit"
                    >
                      ✎
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-red-500 hover:text-red-400 p-2 rounded-lg transition"
                      aria-label="Delete"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
