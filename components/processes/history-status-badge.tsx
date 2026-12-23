import { HISTORY_STATUS_LABEL } from "@/lib/processes";
import { cn } from "@/lib/utils";
import type { HistoryStatus } from "@/types/process";

const STATUS_CLASS: Record<HistoryStatus, string> = {
    approved: "bg-success text-success-foreground",
    sent: "bg-sent text-purple-700",
    correction: "bg-warning text-warning-foreground",
};

type HistoryStatusBadgeProps = {
    status: HistoryStatus;
};

export function HistoryStatusBadge({ status }: HistoryStatusBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex h-7 w-28 shrink-0 items-center justify-center rounded-sm text-sm font-semibold whitespace-nowrap",
                STATUS_CLASS[status],
            )}
        >
            {HISTORY_STATUS_LABEL[status]}
        </span>
    );
}
