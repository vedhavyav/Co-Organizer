import db from "../db.js";

// ✅ Create a new task
export async function createTask(req, res) {
  try {
    const { title } = req.body;
    const userId = req.user?.id;

    if (!userId) return res.status(400).json({ message: "Missing user id" });

    await db.query("INSERT INTO tasks (title, user_id) VALUES (?, ?)", [title, userId]);
    res.status(201).json({ message: "Task created" });
  } catch (err) {
    console.error("Create Task Error:", err);
    res.status(500).json({ error: "Failed to create task" });
  }
}


// ✅ Get all tasks for user
export const getTasks = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM tasks WHERE user_id = ?",
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error("Get Tasks Error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Update task
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;

    await db.query(
      "UPDATE tasks SET title = ? WHERE id = ? AND user_id = ?",
      [title, id, req.user.id]
    );

    res.json({ id: parseInt(id), title });
  } catch (err) {
    console.error("Update Task Error:", err);
    res.status(500).json({ message: "Failed to update task" });
  }
};

// ✅ Delete task
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM tasks WHERE id = ? AND user_id = ?", [
      id,
      req.user.id,
    ]);
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    console.error("Delete Task Error:", err);
    res.status(500).json({ message: "Failed to delete task" });
  }
};
