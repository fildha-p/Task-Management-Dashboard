"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { taskStatuses, type Task, type TaskFormValues } from "@/types/task";

type TaskFormDialogProps = {
  mode: "create" | "edit";
  trigger: React.ReactNode;
  onSave: (values: TaskFormValues) => void;
  task?: Task;
};

const defaultValues: TaskFormValues = {
  title: "",
  description: "",
  status: "Todo",
  dueDate: new Date().toISOString().slice(0, 10),
};

export function TaskFormDialog({
  mode,
  trigger,
  onSave,
  task,
}: TaskFormDialogProps) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<TaskFormValues>(getInitialValues(task));

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(values);
    handleOpenChange(false);
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);

    if (!nextOpen) {
      setValues(getInitialValues(task));
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{mode === "create" ? "Create task" : "Edit task"}</DialogTitle>
          <DialogDescription>
            Add the details below to keep the dashboard clear and organized.
          </DialogDescription>
        </DialogHeader>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor={`${mode}-task-title`}>Title</Label>
            <Input
              id={`${mode}-task-title`}
              value={values.title}
              placeholder="Enter task title"
              onChange={(event) =>
                setValues((currentValues) => ({
                  ...currentValues,
                  title: event.target.value,
                }))
              }
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor={`${mode}-task-description`}>Description</Label>
            <Textarea
              id={`${mode}-task-description`}
              value={values.description}
              placeholder="Add a short description"
              onChange={(event) =>
                setValues((currentValues) => ({
                  ...currentValues,
                  description: event.target.value,
                }))
              }
              required
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={values.status}
                onValueChange={(value) =>
                  setValues((currentValues) => ({
                    ...currentValues,
                    status: value as TaskFormValues["status"],
                  }))
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {taskStatuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${mode}-task-due-date`}>Due date</Label>
              <Input
                id={`${mode}-task-due-date`}
                type="date"
                value={values.dueDate}
                onChange={(event) =>
                  setValues((currentValues) => ({
                    ...currentValues,
                    dueDate: event.target.value,
                  }))
                }
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => handleOpenChange(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="border border-[rgba(240,199,142,0.35)] shadow-none"
            >
              {mode === "create" ? "Create task" : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function getInitialValues(task?: Task): TaskFormValues {
  if (!task) {
    return defaultValues;
  }

  return {
    title: task.title,
    description: task.description,
    status: task.status,
    dueDate: task.dueDate,
  };
}
