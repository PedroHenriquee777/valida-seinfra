import { ChevronDown } from "lucide-react";
import Form from "next/form";

import { CollapsibleFilters } from "@/components/shared/collapsible-filters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { MeasurementWork } from "@/types/measurement";

type MeasurementFiltersProps = {
  works: MeasurementWork[];
  defaultWork: string;
  defaultDate: string;
};

export function MeasurementFilters({
  works,
  defaultWork,
  defaultDate,
}: MeasurementFiltersProps) {
  return (
    // a key recria o formulário quando a URL muda (ex.: voltar), atualizando os campos
    <Form
      key={`${defaultWork}|${defaultDate}`}
      action="/medicoes"
      className="mt-4 flex flex-col gap-4 md:flex-row md:items-end"
    >
      <CollapsibleFilters>
        <div className="md:w-56">
          <label htmlFor="measurement-work" className="text-base font-semibold text-gray-800">
            Obras
          </label>

          <div className="relative mt-1">
            <select
              id="measurement-work"
              name="work"
              defaultValue={defaultWork}
              className="h-9 w-full cursor-pointer appearance-none rounded-lg border border-input bg-card pr-9 pl-3 text-sm text-gray-800 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="">Todas as obras</option>
              {works.map(({ id, title }) => (
                <option key={id} value={id}>
                  {title}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>
        </div>

        <div className="md:w-48">
          <label htmlFor="measurement-date" className="text-base font-semibold text-gray-800">
            Data
          </label>

          <Input
            id="measurement-date"
            name="date"
            type="date"
            defaultValue={defaultDate}
            className="mt-1 h-9 cursor-pointer bg-card"
          />
        </div>

        <Button
          type="submit"
          className="h-9 cursor-pointer rounded-sm bg-blue-600 px-4 text-sm text-white hover:bg-blue-600/90"
        >
          Buscar medições
        </Button>
      </CollapsibleFilters>
    </Form>
  );
}
