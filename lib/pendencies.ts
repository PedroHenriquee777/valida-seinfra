import { normalizeText } from "@/lib/formatters";
import { MOCK_PENDENCIES } from "@/lib/mock-data";
import type {
    Pendency,
    PendencyStats,
    PendencyStatus,
    PendencyStatusFilter,
} from "@/types/pendency";

export const PENDENCIES_PAGE_SIZE = 5;

export const PENDENCY_STATUS_LABEL: Record<PendencyStatus, string> = {
    approved: "Aprovado",
    in_review: "Análise",
    rejected: "Reprovado",
    awaiting_correction: "Correção",
    new_version_sent: "Enviado",
};

export const PENDENCY_STATUSES = Object.keys(PENDENCY_STATUS_LABEL) as PendencyStatus[];

type GetPendenciesParams = {
    search: string;
    department: string;
    status: PendencyStatusFilter;
    date: string;
    page: number;
};

type GetPendenciesResult = {
    items: Pendency[];
    total: number;
    page: number;
    totalPages: number;
};

// temporario: substituir pela chamada à API (busca e paginação no backend)
export async function getPendencies({
    search,
    department,
    status,
    date,
    page,
}: GetPendenciesParams): Promise<GetPendenciesResult> {
    const term = normalizeText(search);

    const filtered = MOCK_PENDENCIES.filter((pendency) => {
        const matchesDepartment = department === "" || pendency.department === department;
        const matchesStatus = status === "" || pendency.status === status;
        const matchesDate = date === "" || pendency.date === date;

        const matchesSearch =
            term === "" ||
            normalizeText(pendency.process).includes(term) ||
            normalizeText(pendency.department).includes(term) ||
            normalizeText(pendency.assignee).includes(term) ||
            normalizeText(pendency.reason).includes(term);

        return matchesDepartment && matchesStatus && matchesDate && matchesSearch;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / PENDENCIES_PAGE_SIZE));

    // NaN e Infinity caem na primeira página
    const requestedPage = Number.isFinite(page) ? Math.floor(page) : 1;
    const currentPage = Math.min(Math.max(requestedPage, 1), totalPages);

    const start = (currentPage - 1) * PENDENCIES_PAGE_SIZE;
    const end = start + PENDENCIES_PAGE_SIZE;

    return {
        items: filtered.slice(start, end),
        total,
        page: currentPage,
        totalPages,
    };
}

// temporario: substituir pelo resumo da API (independe dos filtros)
export async function getPendencyStats(): Promise<PendencyStats> {
    const stats = Object.fromEntries(
        PENDENCY_STATUSES.map((status) => [status, 0]),
    ) as PendencyStats;

    for (const { status } of MOCK_PENDENCIES) {
        stats[status] += 1;
    }

    return stats;
}

// temporario: substituir pela lista de setores da API
export async function getDepartmentOptions(): Promise<string[]> {
    const departments = new Set(MOCK_PENDENCIES.map(({ department }) => department));

    return [...departments].sort((a, b) => a.localeCompare(b, "pt-BR"));
}
