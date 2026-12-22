import { DOCUMENT_STATUS_LABEL } from "@/lib/processes";
import { cn } from "@/lib/utils";
import type { DocumentStatus } from "@/types/process";

const STATUS_CLASS: Record<DocumentStatus, string> = {
    approved: "bg-success text-success-foreground",
    in_review: "bg-info text-info-foreground",
    pending: "bg-pending text-pending-foreground",
    awaiting_correction: "bg-warning text-warning-foreground",
    rejected: "bg-danger text-danger-foreground",
};

type DocumentStatusBadgeProps = {
    status: DocumentStatus;
};

export function DocumentStatusBadge({ status}: DocumentStatusBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex h-7 w-28 shrink-0 items-center justify-center rounded-sm text-sm font-semibold whitespace-nowrap",
                STATUS_CLASS[status],
            )}
        >
            {DOCUMENT_STATUS_LABEL[status]}
        </span>
    );
}