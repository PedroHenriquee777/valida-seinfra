import { CalendarDays, FileText, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type ReportTypeCard = {
    title: string;
    description: string;
    icon: LucideIcon;
    // cor do ícone e do sublinhado do título
    color: "blue" | "green" | "purple";
};

const CARDS: ReportTypeCard[] = [
    {
        title: "Documentos de uma Obra",
        description:
            "Lista todos os documentos vinculados a uma obra específica, com status e histórico de análise.",
        icon: FileText,
        color: "blue",
    },
    {
        title: "Obras por período",
        description:
            "Consolida as obras cadastradas ou em andamento dentro de um intervalo de datas.",
        icon: CalendarDays,
        color: "green",
    },
    {
        title: "Documentos de obra por período",
        description:
            "Reúne documentos de todas as obras conforme a data escolhida, filtrando pelo tipo de data.",
        icon: CalendarDays,
        color: "purple",
    },
];

const COLOR_CLASS: Record<ReportTypeCard["color"], { icon: string; line: string }> = {
    blue: { icon: "bg-blue-600 text-white", line: "border-blue-600" },
    green: { icon: "bg-green-600 text-white", line: "border-green-600" },
    purple: { icon: "bg-purple-600 text-white", line: "border-purple-600" },
};

export function ReportTypeCards() {
    return (
        <section aria-label="Tipos de relatório" className="grid gap-4 md:grid-cols-3">
            {CARDS.map(({ title, description, icon: Icon, color }) => (
                <article
                    key={title}
                    className="rounded-lg border border-card-border bg-card p-4 sm:p-5"
                >
                    <span
                        aria-hidden
                        className={cn(
                            "flex size-10 items-center justify-center rounded-sm",
                            COLOR_CLASS[color].icon,
                        )}
                    >
                        <Icon className="size-5" />
                    </span>

                    <h2
                        className={cn(
                            "mt-3 inline-block border-b-2 pb-1 text-base font-bold text-primary",
                            COLOR_CLASS[color].line,
                        )}
                    >
                        {title}
                    </h2>

                    <p className="mt-2 text-sm text-gray-800">{description}</p>
                </article>
            ))}
        </section>
    );
}
