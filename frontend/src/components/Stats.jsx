
function Stats({ counts }) {
  return (
    <div className="stats">
      <div className="stat-card">
        <p>Total Tasks</p>
        <h2>{counts.all}</h2>
      </div>

      <div className="stat-card">
        <p>Pending</p>
        <h2>{counts.todo}</h2>
      </div>

      <div className="stat-card">
        <p>In Progress</p>
        <h2>{counts.progress}</h2>
      </div>

      <div className="stat-card">
        <p>Completed</p>
        <h2>{counts.done}</h2>
      </div>
    </div>
  );
}

export default Stats;
