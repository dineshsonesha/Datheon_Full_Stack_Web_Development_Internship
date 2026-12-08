import { useEffect, useMemo, useState } from "react";
import useTasks from "../hooks/useTasks";

import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import DashboardStats from "../components/DashboardStats";

export default function Dashboard() {
  const {
    tasks,
    loading,
    error,
    addTask,
    editTask,
    toggleTask,
    removeTask,
    clearCompleted,
  } = useTasks();

  const [filter, setFilter] = useState("all");
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  const [dark, setDark] = useState(
    () => localStorage.getItem("daymark.theme") === "dark"
  );

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("daymark.theme", dark ? "dark" : "light");
  }, [dark]);

  const visibleTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "active" && !task.completed) ||
        (filter === "completed" && task.completed);

      const matchesCategory =
        !category || task.category === category;

      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesFilter && matchesCategory && matchesSearch;
    });
  }, [tasks, filter, category, search]);

  const handleEdit = async (e) => {
    e.preventDefault();

    try {
      await editTask(editingTask._id, {
        title: editingTask.title,
        category: editingTask.category,
        dueDate: editingTask.dueDate,
      });

      setEditingTask(null);
    } catch {
      alert("Unable to update task.");
    }
  };

  const handleClearCompleted = async () => {
    const completedCount = tasks.filter((task) => task.completed).length;

    if (!completedCount) return;

    if (window.confirm(`Delete ${completedCount} completed task(s)?`)) {
      await clearCompleted();
    }
  };

  const today = new Date();

  return (
    <div className="layout">
      <aside className="sidebar">
        <a href="/" className="brand">
          <b>D</b> daymark<span>.</span>
        </a>

        <p className="side-label">WORKSPACE</p>

        <nav>
          {["all", "active", "completed"].map((value) => (
            <button
              key={value}
              className={`nav ${filter === value ? "active" : ""}`}
              onClick={() => {
                setFilter(value);
                setCategory("");
              }}
            >
              {value[0].toUpperCase() + value.slice(1)}
              <small>
                {value === "all"
                  ? tasks.length
                  : value === "active"
                  ? tasks.filter((task) => !task.completed).length
                  : tasks.filter((task) => task.completed).length}
              </small>
            </button>
          ))}
        </nav>

        <hr />

        <p className="side-label">CATEGORIES</p>

        <div className="categories">
          {["Work", "Personal", "Study"].map((value) => (
            <button
              key={value}
              className={category === value ? "active" : ""}
              onClick={() => setCategory(category === value ? "" : value)}
            >
              <span className={`dot ${value.toLowerCase()}`} />
              {value}
            </button>
          ))}
        </div>

        <div className="side-bottom">
          <div className="note">
            <b>Small steps, big progress.</b>
            <p>Stay focused and make today count.</p>
          </div>

          <div className="profile">
            <div className="avatar">D</div>
            <div>
              <strong>Daymark User</strong>
              <small>Personal workspace</small>
            </div>
          </div>
        </div>
      </aside>

      <main>
        <header>
          <div className="crumb">Workspace <span>/</span> <b>Overview</b></div>

          <div className="top-right">
            <time>
              {today.toLocaleDateString(undefined, {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </time>

            <button id="theme" onClick={() => setDark(!dark)}>
              {dark ? "☾" : "☼"}
            </button>
          </div>
        </header>

        <section className="intro">
          <div>
            <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
            <h1>Make today <em>count.</em></h1>
            <p className="sub">
              Organize your work, focus on what matters, and track your progress.
            </p>
          </div>

          <div className="date-card">
            <div>◷</div>
            <div>
              <small>TODAY</small>
              <b>
                {today.toLocaleDateString(undefined, {
                  weekday: "long",
                  month: "short",
                  day: "numeric",
                })}
              </b>
            </div>
          </div>
        </section>

        <DashboardStats tasks={tasks} />

        <section className="tasks">
          <div className="section-head">
            <div>
              <p className="eyebrow">STAY ON TRACK</p>
              <h2>My Tasks <small>{visibleTasks.length}</small></h2>
            </div>

            <button className="clear" onClick={handleClearCompleted}>
              Clear completed
            </button>
          </div>

          <TaskForm onAdd={addTask} />

          <div className="toolbar">
            <div className="tabs">
              {["all", "active", "completed"].map((value) => (
                <button
                  key={value}
                  className={`tab ${filter === value ? "selected" : ""}`}
                  onClick={() => {
                    setFilter(value);
                    setCategory("");
                  }}
                >
                  {value[0].toUpperCase() + value.slice(1)}
                </button>
              ))}
            </div>

            <div className="search">
              <span>⌕</span>
              <input
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {loading ? (
            <p>Loading tasks...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            <TaskList
              tasks={visibleTasks}
              onToggle={toggleTask}
              onEdit={setEditingTask}
              onDelete={removeTask}
            />
          )}
        </section>

        <footer>
          <span>DAYMARK · PERSONAL PRODUCTIVITY</span>
          <span>Made for a more focused day.</span>
        </footer>
      </main>

      {editingTask && (
        <div className="modal-overlay">
          <form className="edit-modal" onSubmit={handleEdit}>
            <div className="dialog-head">
              <h2>Edit task</h2>
              <button type="button" onClick={() => setEditingTask(null)}>
                ×
              </button>
            </div>

            <label>
              Task title
              <input
                value={editingTask.title}
                onChange={(e) =>
                  setEditingTask({ ...editingTask, title: e.target.value })
                }
                required
              />
            </label>

            <div className="dialog-grid">
              <label>
                Category
                <select
                  value={editingTask.category}
                  onChange={(e) =>
                    setEditingTask({ ...editingTask, category: e.target.value })
                  }
                >
                  <option>Work</option>
                  <option>Personal</option>
                  <option>Study</option>
                </select>
              </label>

              <label>
                Due date
                <input
                  type="date"
                  value={editingTask.dueDate || ""}
                  onChange={(e) =>
                    setEditingTask({ ...editingTask, dueDate: e.target.value })
                  }
                />
              </label>
            </div>

            <button className="add save" type="submit">
              Save Changes
            </button>
          </form>
        </div>
      )}
    </div>
  );
}