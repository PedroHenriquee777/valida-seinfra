import { CalendarDays, FileText } from "lucide-react";

import type { ReportTypeCard } from "@/types/report";

export const REPORT_TYPE_CARDS: ReportTypeCard[] = [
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

export const CARD_COLOR_CLASS: Record<ReportTypeCard["color"], { icon: string; line: string }> = {
    blue: { icon: "bg-blue-600 text-white", line: "border-blue-600" },
    green: { icon: "bg-green-600 text-white", line: "border-green-600" },
    purple: { icon: "bg-purple-600 text-white", line: "border-purple-600" },
};