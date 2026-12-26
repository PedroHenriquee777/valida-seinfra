import { REPORT_STATUS_LABEL } from "@/lib/reports";
import { cn } from "@/lib/utils";
import type { ReportStatus } from "@/types/report";

const STATUS_CLASS: Record<ReportStatus, string> = {
    ready: "bg-success text-success-foreground",
    error: "bg-danger text-danger-foreground",
};

type ReportStatusBadgeProps = {
    status: ReportStatus;
};

export function ReportStatusBadge({ status }: ReportStatusBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex h-7 w-24 shrink-0 items-center justify-center rounded-sm text-sm font-semibold whitespace-nowrap",
                STATUS_CLASS[status],
            )}
        >
            {REPORT_STATUS_LABEL[status]}
        </span>
    );
}
