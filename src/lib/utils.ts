import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import type { Task, TaskFilters } from "@/types/task";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export function filterAndSortTasks(tasks: Task[], filters: TaskFilters) {
  const query = filters.search.trim().toLowerCase();

  return [...tasks]
    .filter((task) => {
      const matchesStatus =
        filters.status === "All" ? true : task.status === filters.status;
      const matchesSearch =
        query.length === 0 ? true : task.title.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    })
    .sort((leftTask, rightTask) => {
      const leftDate = new Date(`${leftTask.dueDate}T00:00:00`).getTime();
      const rightDate = new Date(`${rightTask.dueDate}T00:00:00`).getTime();

      return filters.sortDirection === "asc"
        ? leftDate - rightDate
        : rightDate - leftDate;
    });
}

export function getTaskStatusTone(status: Task["status"]) {
  switch (status) {
    case "Todo":
      return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/40 dark:bg-amber-950/30 dark:text-amber-300";
    case "In Progress":
      return "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900/40 dark:bg-sky-950/30 dark:text-sky-300";
    case "Completed":
      return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-950/30 dark:text-emerald-300";
    default:
      return "";
  }
}
