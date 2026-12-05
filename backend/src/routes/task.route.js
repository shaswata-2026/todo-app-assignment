
import express from "express";

import {
  getTasks,
  addTask,
  editTask,
  removeTask
} from "../controllers/task.controller.js";

const router = express.Router();

// Get all tasks
router.get("/", getTasks);

// Create task
router.post("/", addTask);

// Update task
router.patch("/:id", editTask);

// Delete task
router.delete("/:id", removeTask);

export default router;
