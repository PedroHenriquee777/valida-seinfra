"use client";

import { ChevronDown, Search } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useOptimistic, useRef, useState, useTransition } from "react";

import { CollapsibleFilters } from "@/components/shared/collapsible-filters";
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

export function WorkFilters({ companies, defaultValues }: WorkFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();
  // mostra a escolha na hora e volta a seguir a URL quando a navegação termina
  const [values, setOptimisticValues] = useOptimistic(defaultValues);
  const [initialSearch] = useState(defaultValues.search);
  const searchRef = useRef<HTMLInputElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  // acompanha a URL (voltar, link) sem mexer no campo durante a digitação
  useEffect(() => {
    const input = searchRef.current;

    if (input && input !== document.activeElement) {
      input.value = defaultValues.search;
    }
  }, [defaultValues.search]);

  function applyFilters(changes: Partial<WorkFilterValues> = {}) {
    // cancela a busca pendente: o texto atual já vai junto nesta navegação
    clearTimeout(timeoutRef.current);

    const next = { ...values, search: searchRef.current?.value ?? "", ...changes };
    const search = next.search.trim();

    // "page" fica de fora para voltar à primeira página
    const params = new URLSearchParams();
    if (next.company !== ALL_COMPANIES) params.set("company", next.company);
    if (next.date) params.set("date", next.date);
    if (search) params.set("search", search);

    const query = params.toString();

    startTransition(() => {
      setOptimisticValues(next);
      router.replace(query ? `${pathname}?${query}` : pathname);
    });
  }

  function handleSearchChange() {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => applyFilters(), SEARCH_DEBOUNCE_MS);
  }

  return (
    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-[14rem_12rem_minmax(0,20rem)]">
      <CollapsibleFilters buttonClassName="sm:col-span-2">
        <div>
          <label htmlFor="work-company" className="text-base font-semibold text-gray-800">
            Empresas
          </label>

          <div className="relative mt-1">
            <select
              id="work-company"
              value={values.company}
              onChange={(event) => applyFilters({ company: event.target.value })}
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
            onChange={(event) => applyFilters({ date: event.target.value })}
            className="mt-1 h-9 cursor-pointer bg-card"
          />
        </div>
      </CollapsibleFilters>

      <div className="order-first sm:col-span-2 md:order-none lg:col-span-1">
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
            ref={searchRef}
            defaultValue={initialSearch}
            onChange={handleSearchChange}
            placeholder="Pesquisar..."
            className="h-9 bg-card pl-9"
          />
        </div>
      </div>
    </div>
  );
}