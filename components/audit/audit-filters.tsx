import { ChevronDown, Search } from "lucide-react";
import Form from "next/form";
import Link from "next/link";

import { CollapsibleFilters } from "@/components/shared/collapsible-filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AUDIT_ACTION_LABEL,
  AUDIT_ACTIONS,
  AUDIT_PERIOD_LABEL,
  AUDIT_PERIODS,
} from "@/lib/audit";
import type { AuditActionFilter, AuditPeriod } from "@/types/audit";

type AuditFilterValues = {
  search: string;
  action: AuditActionFilter;
  period: AuditPeriod;
};

type AuditFiltersProps = {
  defaultValues: AuditFilterValues;
};

const LABEL_CLASS = "text-base font-semibold text-gray-800";

type FilterSelectProps = {
  name: string;
  label: string;
  defaultValue: string;
  // quando informado, vira a primeira opção (valor vazio) do select
  allLabel?: string;
  options: { value: string; label: string }[];
};

function FilterSelect({ name, label, defaultValue, allLabel, options }: FilterSelectProps) {
  const id = `audit-${name}`;

  return (
    <div>
      <label htmlFor={id} className={LABEL_CLASS}>
        {label}
      </label>

      <div className="relative mt-1">
        <select
          id={id}
          name={name}
          defaultValue={defaultValue}
          className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-input bg-card pr-9 pl-3 text-sm text-gray-800 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {allLabel && <option value="">{allLabel}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
      </div>
    </div>
  );
}

export function AuditFilters({ defaultValues }: AuditFiltersProps) {
  const { search, action, period } = defaultValues;

  return (
    // a key recria o formulário quando a URL muda (ex.: voltar), atualizando os campos
    <Form
      key={`${search}|${action}|${period}`}
      action="/auditoria"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_14rem_14rem]"
    >
      <div className="sm:col-span-2 lg:col-span-1">
        <label htmlFor="audit-search" className={LABEL_CLASS}>
          Buscar
        </label>

        <div className="relative mt-1">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id="audit-search"
            name="search"
            type="search"
            defaultValue={search}
            placeholder="Buscar por processo, empresa"
            className="h-9 bg-card pl-9"
          />
        </div>
      </div>

      <CollapsibleFilters buttonClassName="sm:col-span-2">
        <FilterSelect
          name="action"
          label="Ação"
          defaultValue={action}
          allLabel="Todas as ações"
          options={AUDIT_ACTIONS.map((value) => ({ value, label: AUDIT_ACTION_LABEL[value] }))}
        />
        <FilterSelect
          name="period"
          label="Período"
          defaultValue={period}
          options={AUDIT_PERIODS.map((value) => ({ value, label: AUDIT_PERIOD_LABEL[value] }))}
        />

        <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
          <Button
            type="submit"
            className="h-9 cursor-pointer rounded-sm bg-blue-600 px-6 text-sm text-white hover:bg-blue-600/90"
          >
            Buscar
          </Button>

          <Link
            href="/auditoria"
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-sm border border-input bg-card px-4 text-sm text-gray-800 hover:bg-table-header"
          >
            Limpar Filtros
          </Link>
        </div>
      </CollapsibleFilters>
    </Form>
  );
}
