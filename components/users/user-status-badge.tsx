import { USER_STATUS_LABEL } from "@/lib/users";
import { cn } from "@/lib/utils";
import type { User, UserStatus } from "@/types/user";

const STATUS_CLASS: Record<UserStatus, string> = {
    active: "bg-success text-success-foreground",
    inactive: "bg-danger text-danger-foreground",
};

type UserStatusBadgeProps = {
    status: UserStatus;
};

export function UserStatusBadge({ status }: UserStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-7 w-28 shrink-0 items-center justify-center rounded-sm text-sm font-semibold whitespace-nowrap",
        STATUS_CLASS[status],
      )}
    >
      {USER_STATUS_LABEL[status]}
    </span>
  );
}