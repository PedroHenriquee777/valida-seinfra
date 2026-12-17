import type { Metadata } from "next";

import { Breadcrumb } from "@/components/shared/breadcrumb";
import { Pagination } from "@/components/shared/pagination";
import { StatsGrid } from "@/components/shared/stats-grid";
import { Button } from "@/components/ui/button";
import { UserFilters } from "@/components/users/user-filters";
import { UsersTable } from "@/components/users/users-table";
import { firstValue, type SearchParams } from "@/lib/search-params";
import {
  getUserDepartmentOptions,
  getUsers,
  getUserStats,
  USER_ROLES,
  USER_STATUSES,
} from "@/lib/users";
import type { StatColor } from "@/types/dashboard";
import type { UserRoleFilter, UserStats, UserStatusFilter } from "@/types/user";

export const metadata: Metadata = {
  title: "Usuários | ValidaSEINFRA",
};

const STAT_CARDS: { key: keyof UserStats; label: string; color: StatColor }[] = [
  { key: "active", label: "Ativos", color: "green" },
  { key: "inactive", label: "Inativos", color: "red" },
  { key: "total", label: "Total de usuários", color: "blue" },
  { key: "companies", label: "Empresas cadastradas", color: "orange" },
  { key: "admins", label: "Administrador", color: "purple" },
];

function parseDepartment(value: string | undefined, departments: string[]) {
  return departments.find((department) => department === value) ?? "";
}

function parseRole(value: string | undefined): UserRoleFilter {
  return USER_ROLES.find((role) => role === value) ?? "";
}

function parseStatus(value: string | undefined): UserStatusFilter {
  return USER_STATUSES.find((status) => status === value) ?? "";
}

export default async function UsersPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const departments = await getUserDepartmentOptions();

  const search = firstValue(params.search)?.trim() ?? "";
  const department = parseDepartment(firstValue(params.department), departments);
  const role = parseRole(firstValue(params.role));
  const status = parseStatus(firstValue(params.status));
  const requestedPage = Number(firstValue(params.page)) || 1;

  const [stats, { items, total, page, totalPages }] = await Promise.all([
    getUserStats(),
    getUsers({ search, department, role, status, page: requestedPage }),
  ]);

  // filtros ativos, repassados à paginação para não se perderem ao trocar de página
  const query: Record<string, string> = {};
  if (search) query.search = search;
  if (department) query.department = department;
  if (role) query.role = role;
  if (status) query.status = status;

  return (
    <main className="w-full flex-1 bg-background px-4 py-6 sm:px-8 sm:py-8">
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-lg border border-card-border bg-card p-4 sm:p-5">
        <div>
          <Breadcrumb current="Usuários" />

          <h1 className="mt-1 text-2xl font-bold text-primary">Usuários</h1>
        </div>

        <Button
          type="button"
          // TEMPORÁRIO: levar para o cadastro de usuário quando ele existir.
          className="h-9 cursor-pointer rounded-sm bg-blue-600 px-6 text-sm text-white hover:bg-blue-600/90"
        >
          Adicionar usuário
        </Button>
      </div>

      <StatsGrid
        label="Resumo dos usuários"
        stats={STAT_CARDS.map(({ key, label, color }) => ({
          id: key,
          value: stats[key],
          label,
          color,
        }))}
      />

      <section
        aria-label="Filtros"
        className="mt-4 rounded-lg border border-card-border bg-card p-4 sm:p-5"
      >
        <UserFilters
          departments={departments}
          defaultValues={{ search, department, role, status }}
        />
      </section>

      <div className="mt-4">
        <UsersTable items={items} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-gray-800">
          Mostrando {items.length} de {total} {total === 1 ? "registro" : "registros"}
        </p>

        <Pagination page={page} totalPages={totalPages} basePath="/usuarios" query={query} />
      </div>
    </main>
  );
}
