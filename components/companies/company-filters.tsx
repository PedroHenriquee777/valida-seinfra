"use client";

import { ChevronDown, Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

import { Input } from "@/components/ui/input";

const SEARCH_DEBOUNCE_MS = 300;

type CompanyFiltersProps = {
  defaultSearch: string;
  defaultStatus: string;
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

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    // qualquer mudança de filtro volta para a primeira página
    params.delete("page");

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  }

  function handleSearchChange(value: string) {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(
      () => updateParam("search", value.trim()),
      SEARCH_DEBOUNCE_MS,
    );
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
            defaultValue={defaultSearch}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Pesquisar por nome ou CNPJ"
            className="h-9 bg-card pl-9"
          />
        </div>

        <p className="mt-2 text-sm text-gray-800" aria-live="polite">
          {total} {total === 1 ? "empresa cadastrada" : "empresas cadastradas"}
        </p>
      </div>

      <div>
        <label htmlFor="company-status" className="text-base font-semibold text-gray-800">
          Status
        </label>

        <div className="relative mt-1">
          <select
            id="company-status"
            defaultValue={defaultStatus}
            onChange={(event) =>
              updateParam("status", event.target.value === "all" ? "" : event.target.value)
            }
            className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-input bg-card pr-9 pl-3 text-sm text-gray-800 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value="all">Todos os status</option>
            <option value="active">Ativa</option>
            <option value="inactive">Inativa</option>
          </select>
          <ChevronDown
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
        </div>
      </div>
    </div>
  );
}
