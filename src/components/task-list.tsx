"use client";

import { Pencil, Trash2 } from "lucide-react";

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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatDate } from "@/lib/utils";
import {
  taskStatuses,
  type Task,
  type TaskFormValues,
  type TaskStatus,
} from "@/types/task";

type TaskListProps = {
  tasks: Task[];
  onDelete: (taskId: string) => void;
  onEdit: (taskId: string, values: TaskFormValues) => void;
  onStatusChange: (taskId: string, status: TaskStatus) => void;
};

export function TaskList({
  tasks,
  onDelete,
  onEdit,
  onStatusChange,
}: TaskListProps) {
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
    <>
      <div className="hidden overflow-hidden rounded-[1.5rem] border border-border bg-card/70 md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell>
                  <p className="font-medium text-foreground">{task.title}</p>
                </TableCell>
                <TableCell className="max-w-md text-muted-foreground">
                  {task.description}
                </TableCell>
                <TableCell>
                  <StatusSelect
                    status={task.status}
                    onValueChange={(status) => onStatusChange(task.id, status)}
                  />
                </TableCell>
                <TableCell>{formatDate(task.dueDate)}</TableCell>
                <TableCell>
                  <div className="flex justify-end gap-2">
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
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="grid gap-4 md:hidden">
        {tasks.map((task) => (
          <Card key={task.id} className="bg-card/85">
            <CardContent className="space-y-4 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-foreground">{task.title}</h3>
                  <p className="text-sm leading-6 text-muted-foreground">{task.description}</p>
                </div>
                <StatusBadge status={task.status} />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Due Date
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {formatDate(task.dueDate)}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    Status
                  </p>
                  <div className="mt-1">
                    <StatusSelect
                      status={task.status}
                      onValueChange={(status) => onStatusChange(task.id, status)}
                    />
                  </div>
                </div>
              </div>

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
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}

type StatusSelectProps = {
  status: TaskStatus;
  onValueChange: (status: TaskStatus) => void;
};

function StatusSelect({ status, onValueChange }: StatusSelectProps) {
  return (
    <Select value={status} onValueChange={(value) => onValueChange(value as TaskStatus)}>
      <SelectTrigger className="min-w-[10rem]">
        <SelectValue placeholder="Select status" />
      </SelectTrigger>
      <SelectContent>
        {taskStatuses.map((statusOption) => (
          <SelectItem key={statusOption} value={statusOption}>
            {statusOption}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
