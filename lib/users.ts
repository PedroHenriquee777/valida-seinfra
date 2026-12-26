import { getCompanyOptions } from "@/lib/companies";
import { normalizeText } from "@/lib/formatters";
import { MOCK_USERS } from "@/lib/mock-data";
import type {
    UserRecord,
    UserRole,
    UserRoleFilter,
    UserStats,
    UserStatus,
    UserStatusFilter,
} from "@/types/user";

export const USERS_PAGE_SIZE = 5;

export const USER_ROLE_LABEL: Record<UserRole, string> = {
    admin: "Administrador",
    analyst: "Analista",
    inspector: "Fiscal",
    supervisor: "Supervisor",
};

export const USER_STATUS_LABEL: Record<UserStatus, string> = {
    active: "Ativo",
    inactive: "Inativo",
};

export const USER_ROLES = Object.keys(USER_ROLE_LABEL) as UserRole[];
export const USER_STATUSES = Object.keys(USER_STATUS_LABEL) as UserStatus[];

type GetUsersParams = {
    search: string;
    department: string;
    role: UserRoleFilter;
    status: UserStatusFilter;
    page: number;
};

type GetUsersResult = {
    items: UserRecord[];
    total: number;
    page: number;
    totalPages: number;
};

// temporario: substituir pela chamada à API (busca e paginação no backend)
export async function getUsers({
    search,
    department,
    role,
    status,
    page,
}: GetUsersParams): Promise<GetUsersResult> {
    const term = normalizeText(search);

    const filtered = MOCK_USERS.filter((user) => {
        const matchesDepartment = department === "" || user.department === department;
        const matchesRole = role === "" || user.role === role;
        const matchesStatus = status === "" || user.status === status;

        const matchesSearch =
            term === "" ||
            normalizeText(user.name).includes(term) ||
            normalizeText(user.department).includes(term);

        return matchesDepartment && matchesRole && matchesStatus && matchesSearch;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / USERS_PAGE_SIZE));

    const requestedPage = Number.isFinite(page) ? Math.floor(page) : 1;
    const currentPage = Math.min(Math.max(requestedPage, 1), totalPages);

    const start = (currentPage - 1) * USERS_PAGE_SIZE;

    return {
        items: filtered.slice(start, start + USERS_PAGE_SIZE),
        total,
        page: currentPage,
        totalPages,
    };
}

// temporario: substituir pelo resumo da API (independe dos filtros)
export async function getUserStats(): Promise<UserStats> {
    const companies = await getCompanyOptions();
    const active = MOCK_USERS.filter((user) => user.status === "active").length;

    return {
        active,
        inactive: MOCK_USERS.length - active,
        total: MOCK_USERS.length,
        companies: companies.length,
        admins: MOCK_USERS.filter((user) => user.role === "admin").length,
    };
}

// temporario: substituir pela lista de setores da API
export async function getUserDepartmentOptions(): Promise<string[]> {
    const departments = new Set(MOCK_USERS.map(({ department }) => department));

    return [...departments].sort((a, b) => a.localeCompare(b, "pt-BR"));
}
