import { StatCard } from "@/components/dashboard/stat-card";
import type { DashboardStat } from "@/types/dashboard";

type StatsGridProps = {
    label: string;
    stats: DashboardStat[];
};

export function StatsGrid({ label, stats }: StatsGridProps) {
    return (
        <section aria-label={label} className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-5">
            {stats.map(({ id, value, label: statLabel, color }) => (
                <StatCard
                    key={id}
                    value={value}
                    label={statLabel}
                    color={color}
                    // no mobile o último card ocupa a linha inteira
                    className="text-center last:col-span-2 lg:last:col-span-1"
                />
            ))}
        </section>
    );
}
