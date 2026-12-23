import { ChevronDown, Search } from "lucide-react";
import Form from "next/form";
import Link from "next/link";

import { CollapsibleFilters } from "@/components/shared/collapsible-filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HISTORY_EVENT_LABEL, HISTORY_EVENT_TYPES, PROCESS_TAB_QUERY } from "@/lib/processes";
import type { HistoryEventFilter } from "@/types/process";

export type HistoryFilterValues = {
    search: string;
    type: HistoryEventFilter;
};

type HistoryFiltersProps = {
    basePath: string;
    defaultValues: HistoryFilterValues;
};

const LABEL_CLASS = "text-base font-semibold text-gray-800";

export function HistoryFilters({ basePath, defaultValues }: HistoryFiltersProps) {
    const { search, type } = defaultValues;

    return (
        // a key recria o formulário quando a URL muda (ex.: voltar), atualizando os campos
        <Form
            key={`${search}|${type}`}
            action={basePath}
            className="grid gap-4 md:grid-cols-[12rem_minmax(0,1fr)_18.75rem]"
        >
            {/* mantém a aba de histórico aberta depois da busca */}
            <input type="hidden" name="tab" value={PROCESS_TAB_QUERY.history} />

            <div className="md:col-start-3 md:row-start-1">
                <label htmlFor="history-search" className={LABEL_CLASS}>
                    Buscar
                </label>

                <div className="relative mt-1">
                    <Search
                        aria-hidden
                        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                        id="history-search"
                        name="search"
                        type="search"
                        defaultValue={search}
                        placeholder="Buscar no histórico"
                        className="h-9 bg-card pl-9"
                    />
                </div>
            </div>

            <CollapsibleFilters>
                <div className="md:col-start-1 md:row-start-1">
                    <label htmlFor="history-type" className={LABEL_CLASS}>
                        Filtro
                    </label>

                    <div className="relative mt-1">
                        <select
                            id="history-type"
                            name="type"
                            defaultValue={type}
                            className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-input bg-card pr-9 pl-3 text-sm text-gray-800 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                        >
                            <option value="">Todos os eventos</option>
                            {HISTORY_EVENT_TYPES.map((value) => (
                                <option key={value} value={value}>
                                    {HISTORY_EVENT_LABEL[value]}
                                </option>
                            ))}
                        </select>
                        <ChevronDown
                            aria-hidden
                            className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
                        />
                    </div>
                </div>

                <div className="flex gap-2 md:col-span-3">
                    <Button
                        type="submit"
                        className="h-9 cursor-pointer rounded-sm bg-blue-600 px-6 text-sm text-white hover:bg-blue-600/90"
                    >
                        Buscar
                    </Button>

                    <Link
                        href={`${basePath}?tab=${PROCESS_TAB_QUERY.history}`}
                        className="inline-flex h-9 cursor-pointer items-center justify-center rounded-sm border border-input bg-card px-4 text-sm text-gray-800 hover:bg-table-header"
                    >
                        Limpar Filtros
                    </Link>
                </div>
            </CollapsibleFilters>
        </Form>
    );
}
