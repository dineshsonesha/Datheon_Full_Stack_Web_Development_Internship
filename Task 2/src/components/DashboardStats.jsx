export default function DashboardStats({ tasks }) {
  const completed = tasks.filter((task) => task.completed).length;
  const active = tasks.length - completed;

  const rate = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <section className="stats">
      <article>
        <label>Total Tasks</label>
        <strong>{tasks.length}</strong>
        <small>All your tasks</small>
      </article>

      <article>
        <label>Active Tasks</label>
        <strong>{active}</strong>
        <small>Still in progress</small>
      </article>

      <article>
        <label>Completed</label>
        <strong>{completed}</strong>
        <small>Tasks finished</small>
      </article>

      <article>
        <label>Completion Rate</label>
        <strong>{rate}%</strong>
        <div className="track">
          <i style={{ width: `${rate}%` }} />
        </div>
      </article>
    </section>
  );
}