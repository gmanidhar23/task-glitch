import { useEffect, useRef, useState } from "react";
import { Task } from "../types";
import { generateSalesTasks } from "../utils/seed";
import { sortTasks } from "../utils/logic";

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading] = useState(false);
  const [error] = useState<string | null>(null);

  const [lastDeletedTask, setLastDeletedTask] = useState<Task | null>(null);
  const [isDeleted, setIsDeleted] = useState(false);

  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const stored = localStorage.getItem("tasks");
    if (stored) {
      setTasks(JSON.parse(stored));
    } else {
      const seeded = generateSalesTasks(12);
      setTasks(seeded);
      localStorage.setItem("tasks", JSON.stringify(seeded));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const deleteTask = (task: Task) => {
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
    setLastDeletedTask(task);
    setIsDeleted(true);
  };

  const undoDelete = () => {
    if (!lastDeletedTask) return;
    setTasks((prev) => [...prev, lastDeletedTask]);
    resetUndo();
  };

  const resetUndo = () => {
    setLastDeletedTask(null);
    setIsDeleted(false);
  };

  return {
    tasks,
    setTasks,
    loading,
    error,
    deleteTask,
    undoDelete,
    resetUndo,
    isDeleted,
    derivedSorted: sortTasks(tasks),
    metrics: {},
  };
}
