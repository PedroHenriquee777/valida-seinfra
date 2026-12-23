import {
    Bolt,
    CircleCheck,
    FilePlus,
    FileUp,
    History,
    TriangleAlert,
    type LucideIcon,
} from "lucide-react";

import { HistoryFilters, type HistoryFilterValues } from "./history-filters";
import { HistoryStatusBadge } from "./history-status-badge";
import { formatDayMonth } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { HistoryEvent, HistoryEventType } from "@/types/process";

type ProcessHistoryProps = {
    basePath: string;
    events: HistoryEvent[];
    defaultValues: HistoryFilterValues;
};

const TITLE_ID = "process-history-title";

const EVENT_STYLE: Record<HistoryEventType, { icon: LucideIcon; className: string }> = {
    process_created: { icon: FilePlus, className: "bg-success text-success-foreground" },
    certificate_sent: { icon: FileUp, className: "bg-sent text-purple-700" },
    fgts_sent: { icon: Bolt, className: "bg-sent text-purple-700" },
    correction_requested: { icon: TriangleAlert, className: "bg-warning text-warning-foreground" },
    documents_approved: { icon: CircleCheck, className: "bg-success text-success-foreground" },
};

function HistoryItem({ event }: { event: HistoryEvent }) {
    const { icon: Icon, className } = EVENT_STYLE[event.type];
    const [date, time] = event.occurredAt.split("T");

    return (
        <li className="flex items-start gap-3 py-5 sm:items-center sm:gap-4">
            <span className={cn("flex size-12 shrink-0 items-center justify-center rounded-full", className)}>
                <Icon aria-hidden className="size-6" />
            </span>

            <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                <time dateTime={event.occurredAt} className="flex shrink-0 gap-2 sm:w-16 sm:flex-col sm:gap-0">
                    <span className="text-sm font-bold text-blue-600">{formatDayMonth(date)}</span>
                    <span className="text-sm text-muted-foreground">{time}</span>
                </time>

                <div className="min-w-0 flex-1">
                    <p className="font-semibold break-words text-foreground">{event.title}</p>
                    <p className="text-sm break-words text-gray-800">{event.author}</p>
                </div>

                <HistoryStatusBadge status={event.status} />
            </div>
        </li>
    );
}

export function ProcessHistory({ basePath, events, defaultValues }: ProcessHistoryProps) {
    return (
        <section
            aria-labelledby={TITLE_ID}
            className="rounded-lg border border-card-border bg-card p-4"
        >
            <h2 id={TITLE_ID} className="mb-3 text-base font-bold text-foreground">
                Histórico de Processo
            </h2>

            <HistoryFilters basePath={basePath} defaultValues={defaultValues} />

            {events.length > 0 ? (
                <ol className="mt-2 divide-y divide-card-border">
                    {events.map((event) => (
                        <HistoryItem key={event.id} event={event} />
                    ))}
                </ol>
            ) : (
                <div className="flex flex-col items-center justify-center gap-2 px-4 py-12 text-center">
                    <History aria-hidden className="size-10 text-muted-foreground" />
                    <p className="font-bold text-primary">Nenhum evento encontrado</p>
                </div>
            )}
        </section>
    );
}
