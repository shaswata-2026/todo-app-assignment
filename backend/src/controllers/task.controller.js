
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} from "../models/task.model.js";

// GET /tasks
export const getTasks = (req, res) => {
  const tasks = getAllTasks();

  res.status(200).json({
    success: true,
    data: tasks
  });
};

// POST /tasks
export const addTask = (req, res) => {
  const { title, priority = "medium" } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: "Task title is required"
    });
  }

  if (!["low", "medium", "high"].includes(priority)) {
    return res.status(400).json({
      success: false,
      message: "Invalid priority"
    });
  }

  const task = createTask({ title, priority });

  res.status(201).json({
    success: true,
    data: task
  });
};

// PATCH /tasks/:id
export const editTask = (req, res) => {
  const { id } = req.params;
  const { title, status, priority } = req.body;

  const existingTask = getTaskById(id);

  if (!existingTask) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  const updates = {};

  if (title !== undefined) {
    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Invalid title"
      });
    }
    updates.title = title.trim();
  }

  if (status !== undefined) {
    if (!["todo", "in-progress", "done"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status"
      });
    }
    updates.status = status;
  }

  if (priority !== undefined) {
    if (!["low", "medium", "high"].includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid priority"
      });
    }
    updates.priority = priority;
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      success: false,
      message: "Provide fields to update"
    });
  }

  const updatedTask = updateTask(id, updates);

  res.status(200).json({
    success: true,
    data: updatedTask
  });
};

// DELETE /tasks/:id
export const removeTask = (req, res) => {
  const deleted = deleteTask(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Task deleted successfully"
  });
};
