import { normalizeText, toIsoDateTime } from "@/lib/formatters";
import { MOCK_AUDIT_LOGS } from "@/lib/mock-data";
import type {
    AuditAction,
    AuditActionFilter,
    AuditPeriod,
    AuditRecord,
} from "@/types/audit";

export const AUDIT_PAGE_SIZE = 6;

export const AUDIT_ACTION_LABEL: Record<AuditAction, string> = {
    approval: "Aprovação",
    rejection: "Reprovação",
    correction_request: "Solicitação de correção",
    document_submission: "Envio de documento",
    process_creation: "Criação de processo",
    data_change: "Alteração de dados",
};

export const AUDIT_PERIOD_LABEL: Record<AuditPeriod, string> = {
    "7d": "Últimos 7 dias",
    "30d": "Últimos 30 dias",
    "90d": "Últimos 90 dias",
    all: "Todo o período",
};

export const AUDIT_DEFAULT_PERIOD: AuditPeriod = "7d";

export const AUDIT_ACTIONS = Object.keys(AUDIT_ACTION_LABEL) as AuditAction[];
export const AUDIT_PERIODS = Object.keys(AUDIT_PERIOD_LABEL) as AuditPeriod[];

const PERIOD_DAYS: Record<Exclude<AuditPeriod, "all">, number> = {
    "7d": 7,
    "30d": 30,
    "90d": 90,
};

type GetAuditLogsParams = {
    search: string;
    action: AuditActionFilter;
    period: AuditPeriod;
    page: number;
};

type GetAuditLogsResult = {
    items: AuditRecord[];
    total: number;
    page: number;
    totalPages: number;
};

// primeiro instante (AAAA-MM-DDTHH:mm) incluído no período; "" = sem limite
function getPeriodStart(period: AuditPeriod): string {
    if (period === "all") return "";

    const start = new Date();
    start.setDate(start.getDate() - PERIOD_DAYS[period]);

    return toIsoDateTime(start);
}

// temporario: substituir pela chamada à API (busca e paginação no backend)
export async function getAuditLogs({
    search,
    action,
    period,
    page,
}: GetAuditLogsParams): Promise<GetAuditLogsResult> {
    const term = normalizeText(search);
    const periodStart = getPeriodStart(period);

    const filtered = MOCK_AUDIT_LOGS.filter((record) => {
        const matchesAction = action === "" || record.action === action;
        const matchesPeriod = periodStart === "" || record.occurredAt >= periodStart;

        const matchesSearch =
            term === "" ||
            normalizeText(record.actor).includes(term) ||
            normalizeText(record.process ?? "").includes(term) ||
            normalizeText(record.work ?? "").includes(term) ||
            normalizeText(record.company ?? "").includes(term) ||
            normalizeText(record.document ?? "").includes(term) ||
            normalizeText(AUDIT_ACTION_LABEL[record.action]).includes(term);

        return matchesAction && matchesPeriod && matchesSearch;
    }).sort((a, b) => b.occurredAt.localeCompare(a.occurredAt));

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / AUDIT_PAGE_SIZE));

    // NaN e Infinity caem na primeira página
    const requestedPage = Number.isFinite(page) ? Math.floor(page) : 1;
    const currentPage = Math.min(Math.max(requestedPage, 1), totalPages);

    const start = (currentPage - 1) * AUDIT_PAGE_SIZE;

    return {
        items: filtered.slice(start, start + AUDIT_PAGE_SIZE),
        total,
        page: currentPage,
        totalPages,
    };
}
