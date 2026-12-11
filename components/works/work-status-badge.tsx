import { cn } from "@/lib/utils";
import type { WorkStatus } from "@/types/work";

const STATUS_STYLE: Record<WorkStatus, { label: string; className: string }> = {
  completed: { label: "Concluída", className: "bg-success text-success-foreground" },
  in_progress: { label: "Em andamento", className: "bg-info text-info-foreground" },
  paused: { label: "Paralisada", className: "bg-warning text-warning-foreground" },
};

type WorkStatusBadgeProps = {
    status: WorkStatus;
};

export function WorkStatusBadge({ status }: WorkStatusBadgeProps) {
    const { label, className } = STATUS_STYLE[status];

    return (
        <span
            className={cn(
                "inline-block rounded-sm px-3 py-0.5 text-center text-sm    font-semibold whitespace-nowrap",
                className,
            )}
        >
            {label}
        </span>
    );
}