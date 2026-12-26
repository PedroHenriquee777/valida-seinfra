import { cn } from "@/lib/utils";
import type { DashboardStat, StatColor } from "@/types/dashboard";

const VALUE_COLOR: Record<StatColor, string> = {
    blue: "text-blue-500",
    purple: "text-purple-700",
    orange: "text-orange-400",
    green: "text-green-500",
    red: "text-destructive",
};

type StatCardProps = Omit<DashboardStat, "id"> & {
    className?: string
}

export function StatCard({ value, label, color, className}: StatCardProps) {
    return (
        <div className={cn("rounded-lg border border-card-border bg-card p-4", className)}>
            <p className={cn("text-4xl font-bold leading-none", VALUE_COLOR[color])}>
                {value}
            </p>

            <p className="mt-3 text-xs font-semibold text-gray-800 sm:text-sm">
                {label}
            </p>
        </div>
    );
}