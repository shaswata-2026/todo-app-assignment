
import express from "express";
import cors from "cors";

import taskRoutes from "../src/routes/task.route.js";
import { errorHandler, notFound } from "./middleware/error.middleware.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({
    message: "Task Management API is running"
  });
});

// Task routes
app.use("/tasks", taskRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
