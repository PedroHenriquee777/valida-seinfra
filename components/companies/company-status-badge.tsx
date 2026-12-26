import { cn } from "@/lib/utils";
import type { CompanyStatus } from "@/types/company";

const STATUS_STYLE: Record<CompanyStatus, { label: string; className: string }> = {
  active: { label: "Ativa", className: "bg-success text-success-foreground" },
  inactive: { label: "Inativa", className: "bg-danger text-danger-foreground" },
};

type CompanyStatusBadgeProps = {
  status: CompanyStatus;
};

export function CompanyStatusBadge({ status }: CompanyStatusBadgeProps) {
  const { label, className } = STATUS_STYLE[status];

  return (
    <span
      className={cn(
        "inline-block min-w-[110px] rounded-sm px-3 py-1 text-center text-sm font-semibold",
        className,
      )}
    >
      {label}
    </span>
  );
}
