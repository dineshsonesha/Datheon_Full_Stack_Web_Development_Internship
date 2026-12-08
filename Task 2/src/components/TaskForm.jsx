import { useState } from "react";

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    try {
      await onAdd({ title, category, dueDate });
      setTitle("");
      setCategory("Work");
      setDueDate("");
    } catch {
      alert("Unable to create task. Please try again.");
    }
  };

  return (
    <form className="composer" onSubmit={handleSubmit}>
      <div className="input-line">
        <b>+</b>
        <input
          type="text"
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-bottom">
        <label>
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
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
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </label>

        <button className="add" type="submit">
          + Add Task
        </button>
      </div>
    </form>
  );
}
