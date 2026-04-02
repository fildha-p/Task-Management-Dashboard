import { Badge } from "@/components/ui/badge";
import { cn, getTaskStatusTone } from "@/lib/utils";
import type { TaskStatus } from "@/types/task";

type StatusBadgeProps = {
  status: TaskStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge variant="outline" className={cn("font-medium", getTaskStatusTone(status))}>
      {status}
    </Badge>
  );
}
