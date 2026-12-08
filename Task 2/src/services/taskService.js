const STORAGE_KEY = "daymark.tasks";

function createId() {
  return globalThis.crypto?.randomUUID?.() ||
    `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function readTasks() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];

    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((task) => task && typeof task.title === "string")
      .map((task) => ({
        ...task,
        _id: task._id || task.id || createId(),
        category: ["Work", "Personal", "Study"].includes(task.category)
          ? task.category
          : "Work",
        dueDate: typeof task.dueDate === "string" ? task.dueDate : "",
        completed: Boolean(task.completed),
      }));
  } catch {
    return [];
  }
}

function writeTasks(tasks) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function getTasks() {
  const tasks = readTasks();
  try {
    writeTasks(tasks);
  } catch {
    // The app can still open when browser storage is unavailable.
  }
  return { data: tasks };
}

export function createTask(data) {
  const tasks = readTasks();
  const task = {
    _id: createId(),
    title: data.title.trim(),
    category: data.category || "Work",
    dueDate: data.dueDate || "",
    completed: false,
    createdAt: new Date().toISOString(),
  };
  writeTasks([task, ...tasks]);
  return { data: task };
}

export function updateTask(id, data) {
  const tasks = readTasks();
  let updatedTask;
  const nextTasks = tasks.map((task) => {
    if (task._id !== id) return task;
    updatedTask = { ...task, ...data };
    return updatedTask;
  });
  if (!updatedTask) throw new Error("Task not found");
  writeTasks(nextTasks);
  return { data: updatedTask };
}

export function deleteTask(id) {
  writeTasks(readTasks().filter((task) => task._id !== id));
  return { data: { id } };
}

export function clearCompletedTasks() {
  writeTasks(readTasks().filter((task) => !task.completed));
  return { data: { success: true } };
}
