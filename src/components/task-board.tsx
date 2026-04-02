"use client";

import { CalendarDays, Pencil, Trash2 } from "lucide-react";

import { StatusBadge } from "@/components/status-badge";
import { TaskFormDialog } from "@/components/task-form-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDate } from "@/lib/utils";
import {
  taskStatuses,
  type Task,
  type TaskFormValues,
  type TaskStatus,
} from "@/types/task";

type TaskBoardProps = {
  tasks: Task[];
  onDelete: (taskId: string) => void;
  onEdit: (taskId: string, values: TaskFormValues) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
};

export function TaskBoard({
  tasks,
  onDelete,
  onEdit,
  onStatusChange,
}: TaskBoardProps) {
  const groupedTasks = taskStatuses.map((status) => ({
    status,
    tasks: tasks.filter((task) => task.status === status),
  }));

  if (tasks.length === 0) {
    return (
      <Card className="border-dashed">
        <CardContent className="flex min-h-48 items-center justify-center text-center">
          <div className="space-y-2">
            <p className="text-base font-medium text-foreground">No tasks found</p>
            <p className="text-sm text-muted-foreground">
              Try a different filter or create a new task.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid items-start gap-4 xl:grid-cols-3">
      {groupedTasks.map((group) => (
        <Card key={group.status} className="h-fit self-start bg-card/90">
          <CardContent className="space-y-4 p-5">
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-1">
                <h3 className="text-lg font-semibold text-foreground">{group.status}</h3>
                <p className="text-sm text-muted-foreground">
                  {group.tasks.length} task{group.tasks.length === 1 ? "" : "s"}
                </p>
              </div>
              <StatusBadge status={group.status} />
            </div>

            <div className="space-y-3">
              {group.tasks.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border bg-background/40 p-4 text-sm text-muted-foreground">
                  No tasks in this column.
                </div>
              ) : (
                group.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="rounded-2xl border border-border bg-background/72 p-4 shadow-[0_10px_24px_-20px_rgba(31,41,51,0.45)]"
                  >
                    <div className="space-y-3">
                      <div className="space-y-1.5">
                        <h4 className="text-base font-semibold text-foreground">{task.title}</h4>
                        <p className="text-sm leading-6 text-muted-foreground">
                          {task.description}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-sm text-foreground">
                        <CalendarDays className="size-4 text-primary" />
                        {formatDate(task.dueDate)}
                      </div>

                      <Select
                        value={task.status}
                        onValueChange={(value) => onStatusChange(task.id, value as TaskStatus)}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Change status" />
                        </SelectTrigger>
                        <SelectContent>
                          {taskStatuses.map((status) => (
                            <SelectItem key={status} value={status}>
                              {status}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <div className="flex flex-wrap gap-2">
                        <TaskFormDialog
                          mode="edit"
                          task={task}
                          onSave={(values) => onEdit(task.id, values)}
                          trigger={
                            <Button type="button" variant="outline" size="sm">
                              <Pencil />
                              Edit
                            </Button>
                          }
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() => onDelete(task.id)}
                        >
                          <Trash2 />
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
