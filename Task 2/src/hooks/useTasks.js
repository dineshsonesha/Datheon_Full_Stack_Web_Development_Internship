import { useState } from "react";
import * as taskService from "../services/taskService";

export default function useTasks() {
  const [tasks, setTasks] = useState(() => taskService.getTasks().data);

  const addTask = async (data) => {
    const response = await taskService.createTask(data);
    setTasks((previous) => [response.data, ...previous]);
  };

  const editTask = async (id, data) => {
    const response = await taskService.updateTask(id, data);

    setTasks((previous) =>
      previous.map((task) =>
        task._id === id ? response.data : task
      )
    );
  };

  const toggleTask = async (task) => {
    await editTask(task._id, {
      completed: !task.completed,
    });
  };

  const removeTask = async (id) => {
    await taskService.deleteTask(id);
    setTasks((previous) =>
      previous.filter((task) => task._id !== id)
    );
  };

  const clearCompleted = async () => {
    await taskService.clearCompletedTasks();
    setTasks((previous) =>
      previous.filter((task) => !task.completed)
    );
  };

  return {
    tasks,
    loading: false,
    error: "",
    addTask,
    editTask,
    toggleTask,
    removeTask,
    clearCompleted,
    refreshTasks: () => setTasks(taskService.getTasks().data),
  };
}
