
let tasks = [
  {
    id: 1,
    title: "Learn React",
    status: "todo",
    priority: "high",
    createdAt: new Date().toISOString()
  }
];

let nextId = 2;

// Get all tasks
export const getAllTasks = () => {
  return tasks;
};

// Find task by ID
export const getTaskById = (id) => {
  return tasks.find(task => task.id === Number(id));
};

// Create task
export const createTask = (data) => {
  const newTask = {
    id: nextId++,
    title: data.title.trim(),
    status: "todo",
    priority: data.priority || "medium",
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);

  return newTask;
};

// Update task
export const updateTask = (id, data) => {
  const task = getTaskById(id);

  if (!task) return null;

  Object.assign(task, data);

  return task;
};

// Delete task
export const deleteTask = (id) => {
  const index = tasks.findIndex(
    task => task.id === Number(id)
  );

  if (index === -1) return false;

  tasks.splice(index, 1);

  return true;
};
