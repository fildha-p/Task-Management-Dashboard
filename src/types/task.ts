export const taskStatuses = ["Todo", "In Progress", "Completed"] as const;

export type TaskStatus = (typeof taskStatuses)[number];

export type SortDirection = "asc" | "desc";

export type Task = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
  createdAt: string;
  updatedAt: string;
};

export type TaskFilters = {
  search: string;
  status: TaskStatus | "All";
  sortDirection: SortDirection;
};

export type TaskFormValues = {
  title: string;
  description: string;
  status: TaskStatus;
  dueDate: string;
};
