import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";
import dotenv from "dotenv";
import { authenticateToken } from "../middleware/auth.js";

dotenv.config();

const router = express.Router();


// Routes
router.post("/create", authenticateToken, createTask);
router.get("/", authenticateToken, getTasks);
router.put("/update/:id", authenticateToken, updateTask);
router.delete("/delete/:id", authenticateToken, deleteTask);

export default router;
