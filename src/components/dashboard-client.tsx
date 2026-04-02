"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutGrid, List, LogOut, Plus, Search } from "lucide-react";

import { TaskBoard } from "@/components/task-board";
import { TaskFormDialog } from "@/components/task-form-dialog";
import { TaskList } from "@/components/task-list";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getStoredAuthState, persistAuthState } from "@/lib/auth";
import {
  createTask,
  getStoredTasks,
  persistTasks,
  updateTaskRecord,
  updateTaskStatus,
} from "@/lib/task-storage";
import { filterAndSortTasks } from "@/lib/utils";
import {
  type SortDirection,
  taskStatuses,
  type Task,
  type TaskFilters,
  type TaskFormValues,
  type TaskStatus,
} from "@/types/task";

const pageSize = 5;

const defaultFilters: TaskFilters = {
  search: "",
  status: "All",
  sortDirection: "asc",
};

export function DashboardClient() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>(() =>
    getStoredAuthState() ? getStoredTasks() : [],
  );
  const [filters, setFilters] = useState<TaskFilters>(defaultFilters);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<"table" | "board">("table");
  const isLoggedIn = getStoredAuthState();

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/login");
    }
  }, [isLoggedIn, router]);

  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }

    persistTasks(tasks);
  }, [isLoggedIn, tasks]);

  const filteredTasks = useMemo(() => filterAndSortTasks(tasks, filters), [filters, tasks]);
  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedTasks = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * pageSize;
    return filteredTasks.slice(startIndex, startIndex + pageSize);
  }, [filteredTasks, safeCurrentPage]);
  const completedCount = tasks.filter((task) => task.status === "Completed").length;
  const inProgressCount = tasks.filter((task) => task.status === "In Progress").length;

  function updateFilters(nextFilters: Partial<TaskFilters>) {
    setCurrentPage(1);
    setFilters((currentFilters) => ({
      ...currentFilters,
      ...nextFilters,
    }));
  }

  function handleCreateTask(values: TaskFormValues) {
    setTasks((currentTasks) => [createTask(values), ...currentTasks]);
  }

  function handleEditTask(taskId: string, values: TaskFormValues) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? updateTaskRecord(task, values) : task,
      ),
    );
  }

  function handleDeleteTask(taskId: string) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  }

  function handleStatusChange(taskId: string, status: TaskStatus) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? updateTaskStatus(task, status) : task,
      ),
    );
  }

  function handleLogout() {
    persistAuthState(false);
    router.replace("/login");
  }

  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <header className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-6 sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(35,74,116,0.11),_transparent_32%),radial-gradient(circle_at_top_right,_rgba(206,150,82,0.12),_transparent_22%)]" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-3">
              <h1 className="text-3xl font-semibold text-foreground sm:text-4xl">
                Task Dashboard
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                A clean place to manage work, track progress, and keep deadlines in view without
                the noise.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <ThemeToggle />
              <Button type="button" variant="outline" onClick={handleLogout}>
                <LogOut />
                Logout
              </Button>
              <TaskFormDialog
                mode="create"
                onSave={handleCreateTask}
                trigger={
                  <Button
                    type="button"
                    className="border border-[rgba(240,199,142,0.35)] bg-primary/92 shadow-[0_12px_24px_-14px_rgba(240,199,142,0.38)]"
                  >
                    <Plus />
                    New Task
                  </Button>
                }
              />
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <SummaryCard
            label="Total Tasks"
            value={String(tasks.length)}
            note="Everything currently tracked"
          />
          <SummaryCard
            label="In Progress"
            value={String(inProgressCount)}
            note="Tasks actively moving"
          />
          <SummaryCard
            label="Completed"
            value={String(completedCount)}
            note="Finished and checked off"
          />
        </section>

        <Card>
          <CardHeader className="gap-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <CardTitle>Tasks</CardTitle>
                <CardDescription>
                  Search, filter, sort, and manage your tasks.
                </CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex rounded-2xl border border-border bg-background/66 p-1">
                  <Button
                    type="button"
                    size="sm"
                    variant={viewMode === "table" ? "default" : "ghost"}
                    className={viewMode === "table" ? "shadow-none" : ""}
                    onClick={() => setViewMode("table")}
                  >
                    <List />
                    Table
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant={viewMode === "board" ? "default" : "ghost"}
                    className={viewMode === "board" ? "shadow-none" : ""}
                    onClick={() => setViewMode("board")}
                  >
                    <LayoutGrid />
                    Board
                  </Button>
                </div>
                <div className="text-sm text-muted-foreground">
                  {filteredTasks.length} task{filteredTasks.length === 1 ? "" : "s"}
                </div>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="pl-9"
                  placeholder="Search by title"
                  value={filters.search}
                  onChange={(event) => updateFilters({ search: event.target.value })}
                />
              </div>

              <Select
                value={filters.status}
                onValueChange={(value) =>
                  updateFilters({ status: value as TaskFilters["status"] })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All statuses</SelectItem>
                  {taskStatuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={filters.sortDirection}
                onValueChange={(value) =>
                  updateFilters({ sortDirection: value as SortDirection })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sort by due date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="asc">Due date: soonest first</SelectItem>
                  <SelectItem value="desc">Due date: latest first</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {viewMode === "table" ? (
              <TaskList
                tasks={paginatedTasks}
                onDelete={handleDeleteTask}
                onEdit={handleEditTask}
                onStatusChange={handleStatusChange}
              />
            ) : (
              <TaskBoard
                tasks={paginatedTasks}
                onDelete={handleDeleteTask}
                onEdit={handleEditTask}
                onStatusChange={handleStatusChange}
              />
            )}

            <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                Page {safeCurrentPage} of {totalPages}
              </p>

              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  disabled={safeCurrentPage === 1}
                  onClick={() => setCurrentPage(Math.max(1, safeCurrentPage - 1))}
                >
                  Previous
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  disabled={safeCurrentPage === totalPages}
                  onClick={() => setCurrentPage(Math.min(totalPages, safeCurrentPage + 1))}
                >
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

type SummaryCardProps = {
  label: string;
  value: string;
  note: string;
};

function SummaryCard({ label, value, note }: SummaryCardProps) {
  return (
    <Card className="bg-card/92">
      <CardContent className="p-6">
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {label}
          </p>
          <p className="text-3xl font-semibold text-foreground [font-family:Georgia,'Times_New_Roman',serif]">
            {value}
          </p>
          <p className="text-sm text-muted-foreground">{note}</p>
        </div>
      </CardContent>
    </Card>
  );
}
