import { PENDENCY_STATUS_LABEL } from "@/lib/pendencies";
import { cn } from "@/lib/utils";
import type { PendencyStatus } from "@/types/pendency";

const STATUS_CLASS: Record <PendencyStatus, string> = {
    approved: "bg-success text-success-foreground",
    in_review: "bg-info text-info-foreground",
    rejected: "bg-danger text-danger-foreground",
    awaiting_correction: "bg-warning text-warning-foreground",
    new_version_sent: "bg-sent text-sent-foreground",
};

type PendencyStatusBadgeProps = {
    status: PendencyStatus;
};

export function PendencyStatusBadge({ status }: PendencyStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-7 w-28 items-center justify-center rounded-sm text-sm font-semibold whitespace-nowrap",
        STATUS_CLASS[status],
      )}
    >
      {PENDENCY_STATUS_LABEL[status]}
    </span>
  );
}