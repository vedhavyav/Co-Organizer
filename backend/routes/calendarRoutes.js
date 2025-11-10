import express from "express";
import { addEvent, getAllEvents, updateEvent, deleteEvent } from "../controllers/calendarController.js";

const router = express.Router();

router.get("/", getAllEvents);
router.post("/", addEvent);
router.put("/:id", updateEvent);
router.delete("/:id", deleteEvent);

export default router;
