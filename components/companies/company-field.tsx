import { useId, type ComponentProps } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type CompanyFieldProps = Omit<ComponentProps<"input">, "id"> & {
  label: string;
  error?: string;
  inline?: boolean;
};

export function CompanyField({ label, error, inline, className, ...props }: CompanyFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className={cn(inline && "border-b border-card-border py-3")}>
      <div className={cn(inline && "sm:flex sm:items-center sm:justify-between sm:gap-4")}>
        <label htmlFor={id} className="text-base font-bold text-foreground">
          {label}
        </label>

        <Input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cn("mt-1 h-9 bg-card", inline && "sm:mt-0 sm:w-56 sm:text-center", className)}
          {...props}
        />
      </div>

      {error && (
        <p id={errorId} role="alert" className="mt-1 text-sm font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
