
function Sidebar({ filter, setFilter, counts }) {
  const filters = [
    { label: "All Tasks", value: "all", count: counts.all },
    { label: "To Do", value: "todo", count: counts.todo },
    {
      label: "In Progress",
      value: "in-progress",
      count: counts.progress
    },
    { label: "Completed", value: "done", count: counts.done }
  ];

  return (
    <aside className="sidebar">
      <h2>Task Manager</h2>

      <nav>
        {filters.map((item) => (
          <button
            key={item.value}
            className={filter === item.value ? "active" : ""}
            onClick={() => setFilter(item.value)}
          >
            {item.label}
            <span>{item.count}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
