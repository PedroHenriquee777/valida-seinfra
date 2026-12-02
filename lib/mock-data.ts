import type { DashboardStat, PendingAnalysis } from "@/types/dashboard";

// temporario: substituir pelos dados da API
export const MOCK_PENDING_ANALYSES: PendingAnalysis[] = [
    {
        id: "1",
        work: "Reforma Escola Central",
        document: "Certidão Federal",
        company:"Construtora Alfa",
        sentAt:"2024-05-21",
    },
    {
        id: "2",
        work: "Pavimentação Rua A",
        document:"FGTS",
        company:"Construtora Beta",
        sentAt:"2024-05-21",
    },
    {
        id:"3",
        work:"Construção UBS",
        document:"Contrato Social",
        company:"Construtora Gama",
        sentAt:"2024-05-20",
    },
];
