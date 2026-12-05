
import { useEffect, useMemo, useState } from "react";

import { taskApi } from "./services/taskApi";

import Sidebar from "./components/Sidebar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Stats from "./components/Stats";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks when component mounts
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await taskApi.getTasks();
      setTasks(response.data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Create task
  const handleAdd = async (data) => {
    try {
      const response = await taskApi.createTask(data);

      setTasks((prev) => [response.data, ...prev]);

      setError("");
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  // Mark task complete or reopen
  const handleToggle = async (task) => {
    const newStatus =
      task.status === "done" ? "todo" : "done";

    const previousTasks = tasks;

    // Optimistic UI update
    setTasks((prev) =>
      prev.map((item) =>
        item.id === task.id
          ? { ...item, status: newStatus }
          : item
      )
    );

    try {
      await taskApi.updateTask(task.id, {
        status: newStatus
      });

      setError("");
    } catch (err) {
      setTasks(previousTasks);
      setError(err.message);
    }
  };

  // Delete task
  const handleDelete = async (id) => {
    const previousTasks = tasks;

    setTasks((prev) =>
      prev.filter((task) => task.id !== id)
    );

    try {
      await taskApi.deleteTask(id);
      setError("");
    } catch (err) {
      setTasks(previousTasks);
      setError(err.message);
    }
  };

  // Calculate task counts
  const counts = useMemo(() => ({
    all: tasks.length,
    todo: tasks.filter(
      (task) => task.status === "todo"
    ).length,
    progress: tasks.filter(
      (task) => task.status === "in-progress"
    ).length,
    done: tasks.filter(
      (task) => task.status === "done"
    ).length
  }), [tasks]);

  // Filter, search and sort
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    if (filter !== "all") {
      result = result.filter(
        (task) => task.status === filter
      );
    }

    if (search.trim()) {
      result = result.filter((task) =>
        task.title.toLowerCase().includes(
          search.trim().toLowerCase()
        )
      );
    }

    if (sort === "priority") {
      const order = {
        high: 1,
        medium: 2,
        low: 3
      };

      result.sort(
        (a, b) => order[a.priority] - order[b.priority]
      );
    } else {
      result.sort((a, b) => {
        const difference =
          new Date(a.createdAt) - new Date(b.createdAt);

        return sort === "oldest" ? difference : -difference;
      });
    }

    return result;
  }, [tasks, filter, search, sort]);

  return (
    <div className="app">

      <Sidebar
        filter={filter}
        setFilter={setFilter}
        counts={counts}
      />

      <main className="main-content">

        <header className="header">
          <div>
            <h1>My Tasks</h1>
            <p>Organize your work and stay productive.</p>
          </div>
        </header>

        <Stats counts={counts} />

        <section className="content-card">

          <h2>Create New Task</h2>

          <TaskForm onAdd={handleAdd} />

        </section>

        <section className="content-card">

          <div className="list-header">
            <h2>Task List ({filteredTasks.length})</h2>

            <input
              type="search"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
              <option value="priority">Priority</option>
            </select>
          </div>

          {error && (
            <div className="error">
              {error}
              <button onClick={() => setError("")}>
                ×
              </button>
            </div>
          )}

          {loading ? (
            <p>Loading tasks...</p>
          ) : (
            <TaskList
              tasks={filteredTasks}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          )}

        </section>

      </main>
    </div>
  );
}

export default App;
