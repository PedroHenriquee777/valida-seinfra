"use client";

import { ChevronDown, Search } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Input } from "@/components/ui/input";
import type { WorkCompany } from "@/types/work";

const SEARCH_DEBOUNCE_MS = 300;
const ALL_COMPANIES = "all";

type WorkFilterValues = {
  company: string;
  date: string;
  search: string;
};

type WorkFiltersProps = {
  companies: WorkCompany[];
  defaultValues: WorkFilterValues;
};

function hasChanged(a: WorkFilterValues, b: WorkFilterValues) {
  return a.company !== b.company || a.date !== b.date || a.search !== b.search;
}

function setOrDelete(params: URLSearchParams, key: string, value: string) {
  if (value) {
    params.set(key, value);
  } else {
    params.delete(key);
  }
}

export function WorkFilters({ companies, defaultValues }: WorkFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [values, setValues] = useState(defaultValues);
  const [prevDefaultValues, setPrevDefaultValues] = useState(defaultValues);

  // sincroniza com a URL quando ela muda por fora (voltar, link, limpar filtros)
  if (hasChanged(defaultValues, prevDefaultValues)) {
    setPrevDefaultValues(defaultValues);
    setValues((current) => ({
      ...defaultValues,
      // não sobrescreve o que está sendo digitado (ex.: espaço no fim)
      search:
        defaultValues.search === current.search.trim()
          ? current.search
          : defaultValues.search,
    }));
  }

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  function updateParams({ company, date, search }: WorkFilterValues) {
    const params = new URLSearchParams(searchParams.toString());

    setOrDelete(params, "company", company === ALL_COMPANIES ? "" : company);
    setOrDelete(params, "date", date);
    setOrDelete(params, "search", search);

    // qualquer mudança de filtro volta para a primeira página
    params.delete("page");

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  }

  function handleSearchChange(value: string) {
    const next = { ...values, search: value };
    setValues(next);

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(
      () => updateParams({ ...next, search: value.trim() }),
      SEARCH_DEBOUNCE_MS,
    );
  }

  function handleImmediateChange(field: "company" | "date", value: string) {
    const next = { ...values, [field]: value };

    // cancela a busca pendente e aplica tudo de uma vez, sem sobrescrever os outros filtros
    clearTimeout(timeoutRef.current);
    setValues(next);
    updateParams({ ...next, search: next.search.trim() });
  }

  return (
    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-[14rem_12rem_minmax(0,20rem)]">
      <div>
        <label htmlFor="work-company" className="text-base font-semibold text-gray-800">
          Empresas
        </label>

        <div className="relative mt-1">
          <select
            id="work-company"
            value={values.company}
            onChange={(event) => handleImmediateChange("company", event.target.value)}
            className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-input bg-card pr-9 pl-3 text-sm text-gray-800 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <option value={ALL_COMPANIES}>Todas as empresas</option>
            {companies.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
        </div>
      </div>

      <div>
        <label htmlFor="work-date" className="text-base font-semibold text-gray-800">
          Data
        </label>

        <Input
          id="work-date"
          type="date"
          value={values.date}
          onChange={(event) => handleImmediateChange("date", event.target.value)}
          className="mt-1 h-9 cursor-pointer bg-card"
        />
      </div>

      <div className="sm:col-span-2 lg:col-span-1">
        <label htmlFor="work-search" className="text-base font-semibold text-gray-800">
          Pesquisa
        </label>

        <div className="relative mt-1">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id="work-search"
            type="search"
            value={values.search}
            onChange={(event) => handleSearchChange(event.target.value)}
            placeholder="Pesquisar..."
            className="h-9 bg-card pl-9"
          />
        </div>
      </div>
    </div>
  );
}