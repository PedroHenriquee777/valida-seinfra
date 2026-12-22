import { ArrowUp, Check, Pencil, Plus, TriangleAlert, X, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { AuditAction } from "@/types/audit";

const ACTION_STYLE: Record<AuditAction, { icon: LucideIcon; className: string }> = {
  approval: { icon: Check, className: "bg-success text-success-foreground" },
  rejection: { icon: X, className: "bg-danger text-danger-foreground" },
  correction_request: { icon: TriangleAlert, className: "bg-warning text-warning-foreground" },
  document_submission: { icon: ArrowUp, className: "bg-sent text-sent-foreground" },
  process_creation: { icon: Plus, className: "bg-success text-success-foreground" },
  data_change: { icon: Pencil, className: "bg-warning text-warning-foreground" },
};

type AuditActionIconProps = {
  action: AuditAction;
};

export function AuditActionIcon({ action }: AuditActionIconProps) {
  const { icon: Icon, className } = ACTION_STYLE[action];

  return (
    <span
      aria-hidden
      className={cn("flex size-10 shrink-0 items-center justify-center rounded-full", className)}
    >
      <Icon className="size-5" />
    </span>
  );
}
