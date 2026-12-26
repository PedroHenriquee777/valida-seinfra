import { ChevronDown, Search } from "lucide-react";
import Form from "next/form";
import Link from "next/link";

import { CollapsibleFilters } from "@/components/shared/collapsible-filters";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { PENDENCY_STATUS_LABEL, PENDENCY_STATUSES } from "@/lib/pendencies";
import type { PendencyStatusFilter } from "@/types/pendency";

type PendencyFilterValues = {
    search: string;
    department: string;
    status: PendencyStatusFilter;
    date: string;
};

type PendencyFilterProps = {
    departments: string[];
    defaultValues: PendencyFilterValues;
};

const LABEL_CLASS = "text-base font-semibold text-gray-800";
const SELECT_CLASS = "h-9 w-full cursor-pointer appearance-none rounded-lg border border-input bg-card pr-9 pl-3 text-sm text-gray-800 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

function SelectArrow() {
    return (
        <ChevronDown
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
        />
    );
}

export function PendencyFilters({ departments, defaultValues }: PendencyFilterProps) {
    const { search, department, status, date } = defaultValues;

    return (
        // a key recria o formulário quando a URL muda (ex.: voltar), atualizando os campos
        <Form
            key={`${search}|${department}|${status}|${date}`}
            action="/pendencias"
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_12rem_12rem_12rem]"
        >
            <div className="sm:col-span-2 lg:col-span-1">
                <label htmlFor="pendency-search" className={LABEL_CLASS}>
                    Buscar
                </label>

                <div className="relative mt-1">
                    <Search
                        aria-hidden
                        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                        id="pendency-search"
                        name="search"
                        type="search"
                        defaultValue={search}
                        placeholder="Filtrar por número de processos, setores..."
                        className="h-9 bg-card pl-9"
                    />
                </div>
            </div>

            <CollapsibleFilters buttonClassName="sm:col-span-2">
                <div>
                    <label htmlFor="pendency-department" className={LABEL_CLASS}>
                        Setor
                    </label>

                    <div className="relative mt-1">
                        <select
                            id="pendency-department"
                            name="department"
                            defaultValue={department}
                            className={SELECT_CLASS}
                        >
                            <option value="">Todos</option>
                            {departments.map((name) => (
                                <option key={name} value={name}>
                                    {name}
                                </option>
                            ))}
                        </select>
                        <SelectArrow />
                    </div>
                </div>

                <div>
                    <label htmlFor="pendency-status" className={LABEL_CLASS}>
                        Status
                    </label>

                    <div className="relative mt-1">
                        <select
                            id="pendency-status"
                            name="status"
                            defaultValue={status}
                            className={SELECT_CLASS}
                        >
                            <option value="">Todos</option>
                            {PENDENCY_STATUSES.map((value) => (
                                <option key={value} value={value}>
                                    {PENDENCY_STATUS_LABEL[value]}
                                </option>
                            ))}
                        </select>
                        <SelectArrow />
                    </div>
                </div>

                <div>
                    <label htmlFor="pendency-date" className={LABEL_CLASS}>
                        Data
                    </label>

                    <Input
                        id="pendency-date"
                        name="date"
                        type="date"
                        defaultValue={date}
                        className="mt-1 h-9 cursor-pointer bg-card"
                    />
                </div>

                <div className="flex gap-2 sm:col-span-2 lg:col-span-4">
                    <Button
                        type="submit"
                        className="h-9 cursor-pointer rounded-sm bg-blue-600 px-6 text-sm text-white hover:bg-blue-600/90"
                    >
                        Buscar
                    </Button>

                    <Link
                        href="/pendencias"
                        className="inline-flex h-9 cursor-pointer items-center justify-center rounded-sm border border-input bg-card px-4 text-sm text-gray-800 hover:bg-table-header"
                    >
                        Limpar Filtros
                    </Link>
                </div>
            </CollapsibleFilters>
        </Form>
    );
}
