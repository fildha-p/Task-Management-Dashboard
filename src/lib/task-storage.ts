import seededTasks from "@/data/mock-tasks.json";
import type { Task, TaskFormValues, TaskStatus } from "@/types/task";

const taskStorageKey = "task-management-tasks";

export function getSeededTasks() {
  return seededTasks as Task[];
}

export function getStoredTasks() {
  if (typeof window === "undefined") {
    return getSeededTasks();
  }

  const tasks = window.localStorage.getItem(taskStorageKey);
  if (!tasks) {
    window.localStorage.setItem(taskStorageKey, JSON.stringify(getSeededTasks()));
    return getSeededTasks();
  }

  try {
    return normalizeTasks(JSON.parse(tasks));
  } catch {
    window.localStorage.setItem(taskStorageKey, JSON.stringify(getSeededTasks()));
    return getSeededTasks();
  }
}

export function persistTasks(tasks: Task[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(taskStorageKey, JSON.stringify(tasks));
}

export function createTask(values: TaskFormValues): Task {
  const timestamp = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    ...values,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function updateTaskRecord(task: Task, values: TaskFormValues): Task {
  return {
    ...task,
    ...values,
    updatedAt: new Date().toISOString(),
  };
}

export function updateTaskStatus(task: Task, status: TaskStatus): Task {
  return {
    ...task,
    status,
    updatedAt: new Date().toISOString(),
  };
}

function normalizeTasks(value: unknown): Task[] {
  if (!Array.isArray(value)) {
    return getSeededTasks();
  }

  const normalizedTasks = value
    .map((task) => normalizeTask(task))
    .filter((task): task is Task => task !== null);

  return normalizedTasks.length > 0 ? normalizedTasks : getSeededTasks();
}

function normalizeTask(value: unknown): Task | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const candidate = value as Partial<Task> & { scheduledDate?: string };

  if (
    typeof candidate.id !== "string" ||
    typeof candidate.title !== "string" ||
    typeof candidate.description !== "string" ||
    typeof candidate.status !== "string" ||
    typeof candidate.createdAt !== "string" ||
    typeof candidate.updatedAt !== "string"
  ) {
    return null;
  }

  const scheduledDate =
    typeof candidate.scheduledDate === "string"
      ? candidate.scheduledDate
      : typeof candidate.dueDate === "string"
        ? candidate.dueDate
        : new Date().toISOString().slice(0, 10);

  return {
    id: candidate.id,
    title: candidate.title,
    description: candidate.description,
    status: isTaskStatus(candidate.status) ? candidate.status : "Todo",
    dueDate: scheduledDate,
    createdAt: candidate.createdAt,
    updatedAt: candidate.updatedAt,
  };
}

function isTaskStatus(value: string): value is TaskStatus {
  return value === "Todo" || value === "In Progress" || value === "Completed";
}
