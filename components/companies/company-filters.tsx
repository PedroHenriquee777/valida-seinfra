"use client";

import { ChevronDown, Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { CollapsibleFilters } from "@/components/shared/collapsible-filters";
import { Input } from "@/components/ui/input";
import type { CompanyStatusFilter } from "@/lib/companies";

const SEARCH_DEBOUNCE_MS = 300;

const STATUS_OPTIONS: { value: CompanyStatusFilter; label: string }[] = [
  { value: "all", label: "Todos os status" },
  { value: "active", label: "Ativa" },
  { value: "inactive", label: "Inativa" },
];

function isStatusFilter(value: string): value is CompanyStatusFilter {
  return STATUS_OPTIONS.some((option) => option.value === value);
}

type CompanyFiltersProps = {
  defaultSearch: string;
  defaultStatus: CompanyStatusFilter;
  total: number;
};

export function CompanyFilters({
  defaultSearch,
  defaultStatus,
  total,
}: CompanyFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [search, setSearch] = useState(defaultSearch);
  const [status, setStatus] = useState(defaultStatus);
  const [prevDefaultSearch, setPrevDefaultSearch] = useState(defaultSearch);
  const [prevDefaultStatus, setPrevDefaultStatus] = useState(defaultStatus);

  // sincroniza com a URL quando ela muda por fora (voltar, link, limpar filtros)
  if (defaultSearch !== prevDefaultSearch) {
    setPrevDefaultSearch(defaultSearch);
    // não sobrescreve o que está sendo digitado (ex.: espaço no fim)
    if (defaultSearch !== search.trim()) setSearch(defaultSearch);
  }

  if (defaultStatus !== prevDefaultStatus) {
    setPrevDefaultStatus(defaultStatus);
    setStatus(defaultStatus);
  }

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  function updateParams(values: { search: string; status: CompanyStatusFilter }) {
    const params = new URLSearchParams(searchParams.toString());

    if (values.search) {
      params.set("search", values.search);
    } else {
      params.delete("search");
    }

    if (values.status !== "all") {
      params.set("status", values.status);
    } else {
      params.delete("status");
    }

    // qualquer mudança de filtro volta para a primeira página
    params.delete("page");

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  }

  function handleSearchChange(value: string) {
    setSearch(value);

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(
      () => updateParams({ search: value.trim(), status }),
      SEARCH_DEBOUNCE_MS,
    );
  }

  function handleStatusChange(value: string) {
    if (!isStatusFilter(value)) return;

    // cancela a busca pendente e aplica tudo de uma vez, sem sobrescrever o status
    clearTimeout(timeoutRef.current);
    setStatus(value);
    updateParams({ search: search.trim(), status: value });
  }

  return (
    <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,16rem)] lg:grid-cols-[minmax(0,26rem)_minmax(0,16rem)] lg:gap-12">
      <div>
        <label htmlFor="company-search" className="text-base font-semibold text-gray-800">
          Buscar
        </label>

        <div className="relative mt-1">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id="company-search"
            type="search"
            value={search}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Pesquisar por nome ou CNPJ"
            className="h-9 bg-card pl-9"
          />
        </div>

        <p className="mt-2 text-sm text-gray-800" aria-live="polite">
          {total} {total === 1 ? "empresa cadastrada" : "empresas cadastradas"}
        </p>
      </div>

      <CollapsibleFilters buttonClassName="sm:col-span-2">
        <div>
          <label htmlFor="company-status" className="text-base font-semibold text-gray-800">
            Status
          </label>

          <div className="relative mt-1">
            <select
              id="company-status"
              value={status}
              onChange={(event) => handleStatusChange(event.target.value)}
              className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-input bg-card pr-9 pl-3 text-sm text-gray-800 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {STATUS_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value} className="cursor-pointer">
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>
      </CollapsibleFilters>
    </div>
  );
}
