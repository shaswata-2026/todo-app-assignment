
const API_URL = import.meta.env.VITE_API_URL;

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    }
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return result;
}

export const taskApi = {
  getTasks: () => request("/tasks"),

  createTask: (data) =>
    request("/tasks", {
      method: "POST",
      body: JSON.stringify(data)
    }),

  updateTask: (id, data) =>
    request(`/tasks/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data)
    }),

  deleteTask: (id) =>
    request(`/tasks/${id}`, {
      method: "DELETE"
    })
};
