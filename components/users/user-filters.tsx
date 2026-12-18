import { ChevronDown, Search } from "lucide-react";
import Form from "next/form";
import Link from "next/link";

import { CollapsibleFilters } from "@/components/shared/collapsible-filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  USER_ROLE_LABEL,
  USER_ROLES,
  USER_STATUS_LABEL,
  USER_STATUSES,
} from "@/lib/users";
import type { UserRoleFilter, UserStatusFilter } from "@/types/user";

type UserFilterValues = {
  search: string;
  department: string;
  role: UserRoleFilter;
  status: UserStatusFilter;
};

type UserFiltersProps = {
  departments: string[];
  defaultValues: UserFilterValues;
};

const LABEL_CLASS = "text-base font-semibold text-gray-800";

type FilterSelectProps = {
  name: string;
  label: string;
  defaultValue: string;
  options: { value: string; label: string }[];
};

function FilterSelect({ name, label, defaultValue, options }: FilterSelectProps) {
  const id = `user-${name}`;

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
          <option value="">Todos</option>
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

export function UserFilters({ departments, defaultValues }: UserFiltersProps) {
  const { search, department, role, status } = defaultValues;

  return (
    // a key recria o formulário quando a URL muda (ex.: voltar), atualizando os campos
    <Form
      key={`${search}|${department}|${role}|${status}`}
      action="/usuarios"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_12rem_12rem_12rem]"
    >
      <div className="sm:col-span-2 lg:col-span-1">
        <label htmlFor="user-search" className={LABEL_CLASS}>
          Buscar
        </label>

        <div className="relative mt-1">
          <Search
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id="user-search"
            name="search"
            type="search"
            defaultValue={search}
            placeholder="Pesquisar por nome ou setor"
            className="h-9 bg-card pl-9"
          />
        </div>
      </div>

      <CollapsibleFilters buttonClassName="sm:col-span-2">
        <FilterSelect
          name="department"
          label="Setor"
          defaultValue={department}
          options={departments.map((name) => ({ value: name, label: name }))}
        />
        <FilterSelect
          name="role"
          label="Perfil"
          defaultValue={role}
          options={USER_ROLES.map((value) => ({ value, label: USER_ROLE_LABEL[value] }))}
        />
        <FilterSelect
          name="status"
          label="Status"
          defaultValue={status}
          options={USER_STATUSES.map((value) => ({ value, label: USER_STATUS_LABEL[value] }))}
        />

        <div className="flex gap-2 sm:col-span-2 lg:col-span-4">
          <Button
            type="submit"
            className="h-9 cursor-pointer rounded-sm bg-blue-600 px-6 text-sm text-white hover:bg-blue-600/90"
          >
            Buscar
          </Button>

          <Link
            href="/usuarios"
            className="inline-flex h-9 cursor-pointer items-center justify-center rounded-sm border border-input bg-card px-4 text-sm text-gray-800 hover:bg-table-header"
          >
            Limpar Filtros
          </Link>
        </div>
      </CollapsibleFilters>
    </Form>
  );
}
